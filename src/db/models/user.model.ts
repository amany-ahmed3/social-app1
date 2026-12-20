
import {Schema,model} from 'mongoose';
import {Gender,IUser} from "../../common/interface/user.interface";

const schema = new Schema<IUser>({
    userName:{type:String, required:true, trim:true},
    password:{type:String, required:true,trim:true, unique:true},
    email:{type:String, required:true},
    profilePicPath:String,
    gender:{type:Number, gender:Gender},
    isVerified:{type:Boolean, default:false}
},{
    timestamps:true
});


export const User = model<IUser>('User',schema);