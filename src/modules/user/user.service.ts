import requestListRepo from "../../db/repository/request-list.repository";
import {AppError} from "../../common/error/error";
import requestListRepository from "../../db/repository/request-list.repository";
import friendListRepository from "../../db/repository/friend-list.repository";

class UserService {
    async sendFriendRequest(userId: string, receiverId: string) {
        //check of already friends.
        const isFriends=await friendListRepository.getOne({
            friends:{$all: [userId,receiverId]}
        });
        if(isFriends)throw new AppError('you are already friends ',409);
        //todo:check if has been blocked.
        //check if has a friend request.
        const requestExist = await requestListRepo.getOne({
            $or: [
                {sender: userId, receiver: receiverId},
                {sender: receiverId, receiver: userId}
            ]
        });
        if (requestExist) throw new AppError('you already have a request', 409);
        // save request into db
        await requestListRepository.create({
            sender: userId,
            receiver: receiverId
        });
    }

    async acceptFriendRequest(userId: string, friendRequestId: string) {
        //check existence of request
        const friendRequestExist = await requestListRepo.getOne({_id: friendRequestId});
        //if no ,throw error
        if (!friendRequestExist) throw new AppError('friend request not found', 404);
        // check ownership[userId !== request.receiver]
        if (friendRequestExist.receiver.toString() !== userId)
            throw new AppError('you are not authorized to accept friend', 404);
        //delete request from db
        await requestListRepository.deleteOne({_id: friendRequestId});
        //create new friend into db
        await friendListRepository.create({
            friends: [friendRequestExist.receiver, friendRequestExist.sender]
        });
    }

    async declineFriendRequest(userId: string, friendRequestId: string) {
        //check existence of request
        const friendRequestExist = await requestListRepo.getOne({_id: friendRequestId});
        //if no ,throw error
        if (!friendRequestExist) throw new AppError('friend request not found', 404);
        // check ownership[userId !== request.receiver]
        if (friendRequestExist.receiver.toString() !== userId)
            throw new AppError('you are not authorized to accept friend', 404);
        //delete request from db
        await requestListRepository.deleteOne({_id: friendRequestId});

    }

    async deleteFriendRequest(userId: string, friendRequestId: string) {
        //check existence of request
        const friendRequestExist = await requestListRepo.getOne({_id: friendRequestId});
        //if no ,throw error
        if (!friendRequestExist) throw new AppError('friend request not found', 404);
        // check ownership[userId !== request.receiver]
        if (friendRequestExist.sender.toString() !== userId)
            throw new AppError('you are not authorized to accept friend', 404);
        //delete request from db
        await requestListRepository.deleteOne({_id: friendRequestId});

    }
}

export const userService =new UserService();