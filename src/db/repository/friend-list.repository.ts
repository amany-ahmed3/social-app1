import {IFriendList} from "../../common/interface/friend-request.interface";
import {FriendList} from "../models/friend-list.model";
import {QueryFilter} from "mongoose";

function create(data:IFriendList){
    return FriendList.create(data)
}

function getOne(filter:QueryFilter<IFriendList>){
return FriendList.findOne(filter)
}

const friendListRepo={
    create,
    getOne,
}

export default friendListRepo;