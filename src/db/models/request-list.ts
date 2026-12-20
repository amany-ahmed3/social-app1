import {model, Schema} from 'mongoose';
import {IRequestList} from '../../common/interface/request.interface';

const schema = new Schema<IRequestList>(
    {
        sender:{type:Schema.Types.ObjectId,ref:'User',required:true},
        receiver:{type:Schema.Types.ObjectId,ref:'User',required:true},
    },
    {
        timestamps:{
            updatedAt:false,
        }
    }
)


export const RequestList = model<IRequestList>('RequestList',schema);