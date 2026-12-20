import {IRequestList} from "../../common/interface/request.interface";
import {RequestList} from "../models/request-list";
import { QueryFilter } from "mongoose";

function create(data:IRequestList){
 return  RequestList.create(data);
}

function getOne(filter:QueryFilter<IRequestList>){
    return RequestList.findOne(filter);
}

function  deleteOne (filter:QueryFilter<IRequestList>){
    return RequestList.deleteOne(filter);
}

const requestListRepo={
    create,
    getOne,
    deleteOne
}
export default requestListRepo;