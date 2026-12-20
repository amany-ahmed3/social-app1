import {Schema,model} from 'mongoose';
import {IFriendList} from '../../common/interface/friend-request.interface';
const schema = new Schema<IFriendList>(
    {
     friends:[{type:Schema.Types.ObjectId,ref:'User',}],
    }, {
     timestamps:{updatedAt:false}
    }
)

export const FriendList = model<IFriendList>('FriendList',schema);