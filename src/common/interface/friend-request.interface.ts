import {Schema} from "mongoose";

 export interface IFriendList{
    friends:(string|Schema.Types.ObjectId)[];
    createdAt?:Date;
}