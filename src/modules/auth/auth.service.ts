import {checkUserExists, createUser, getUserById} from "../../db/repository/user.repository";
import {AppError} from "../../common/error/error";
import bcrypt from'bcrypt';
import {Gender} from "../../common/interface/user.interface";
import jwt, {JwtPayload} from 'jsonwebtoken';
import { env } from "../../common/config/env";
import  crypto from "crypto";
import cache from "../../common/cache/redis";
import {generateAccessToken, generateRefreshToken, toSeconds} from "../../common/utils/utils";
import {sendEmail} from "../../common/email/nodemailer";


interface registerDTO{
    userName:string;
    email:string;
    password:string;
    gender:Gender;

}
interface loginDTO{
    email:string;
    password:string;
}


class AuthService{
    async register(data:registerDTO){
    const userExists = await checkUserExists(data.email);

    if(userExists) throw new AppError('User already exists', 409);

    data.password = await bcrypt.hash(data.password,10);
    const createdUser= await createUser(data);

    const otp = crypto.randomInt(10000,99999);
    await cache.set(`otp:${createdUser.email}`,String(otp),toSeconds(5,'m'));

    await sendEmail({
        to:createdUser.email,
        title:'new OTP',
        body:`<h1> your otp is ${otp} </h1>`});

    const user = await getUserById(createdUser._id.toString());
    const {password,...rest}=user;
    return rest;
    }

    async login(data:loginDTO){
      const user = await  checkUserExists(data.email);
      if(!user)throw new AppError ('User not found',404);

      const match =   bcrypt.compareSync(data.password, user.password)
      if(!match)throw new AppError('Invalid credentials',401);

    const accessToken = generateAccessToken({sub:user._id.toString(),userName:user.userName});
    const refreshToken =generateRefreshToken({sub:user._id.toString(),userName:user.userName});

    await cache.set(`refresh-token:${refreshToken}`,refreshToken,toSeconds(1,'w'));

    return{
        accessToken,
        refreshToken,
    }
    }
// refresh token >> access token and refresh token
    async refreshToken(token:string){
        const payload=jwt.verify(token,env.jwt.refreshSecret) as JwtPayload;

        const isCashed = cache.get(`refresh-token:${token}`);
       if(!isCashed) throw new AppError('Invalid refresh token',401);// todo:log out from all devices

       const newAccessToken=  generateAccessToken({sub:String(payload.sub),userName:payload.userName});
       const newRefreshToken =  generateRefreshToken({sub:String(payload.sub),userName:payload.userName});

       await cache.set(`refresh-token:${newRefreshToken}`,newRefreshToken,toSeconds(1,'w'));
       await cache.del(`refresh-token:${token}`);

       return {
           accessToken:newAccessToken,
           refreshToken:newRefreshToken
       }
    }
}

export const authService = new AuthService();
