import {Schema} from 'mongoose';

 export interface IRequestList{
    sender:string|Schema.Types.ObjectId;
    receiver:string|Schema.Types.ObjectId;
    createdAt?:Date;
}