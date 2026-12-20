import {NextFunction,Request,Response, Router} from "express";
import {authService} from "./auth.service";

export const authRouter = Router();

authRouter.post('/register',
    async (req:Request,res:Response,next:NextFunction)=>{

        const user = await authService.register(req.body);
        res.status(201).json({
            message:"User created Successfully",
            success:true,
            data:user
        });
}
);

authRouter.post('/login',
    async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const {accessToken,refreshToken} = await authService.login(req.body);
        res.status(201).json({
            message:' login successfully',
            success:true,
            data: {accessToken,refreshToken} });
    }catch(error){
        next(error);
    }
}
);


authRouter.post('/refresh-token',
    async(req:Request,res:Response,next:NextFunction)=>{
        try{
            const {token }= req.body;
            const{accessToken,refreshToken} = await authService.refreshToken(token);
            res.status(201).json({
                message:' login successfully',
                success:true,
                data: {accessToken,refreshToken} });
        }catch(error){
            next(error);
        }
    }
);
