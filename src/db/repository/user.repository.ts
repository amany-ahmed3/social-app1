import {User} from "../models/user.model";
import {IUser} from "../../common/interface/user.interface";

export async function createUser(data: Omit<IUser, 'isVerified'>){
   return  User.create(data);
}

export async function checkUserExists(email:string){
    return User.findOne({email:email});
}

export async function getUserById(id:string){
    return  User.findOne({_id:id},{},{lean:true}) as unknown as IUser;
}