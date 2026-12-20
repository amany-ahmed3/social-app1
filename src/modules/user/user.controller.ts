import { NextFunction, Request, Response, Router } from "express";
import { userService } from "./user.service";

 export const userRouter = Router();

userRouter.post(
    '/send-friend-request',
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { receiverId } = req.body;
            await userService.sendFriendRequest(
                '6b23c117e4f9ec9511572174',
                receiverId
            );
            res.sendStatus(204); // success but no content
        } catch (error) {
            next(error);
        }
    }
);

userRouter.post(
    '/accept-friend-request',
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { friendRequestId } = req.body;
            await userService.acceptFriendRequest(
                '6b23c117e4f9ec9511572174',
                friendRequestId
            );
            res.sendStatus(204);
        } catch (error) {
            next(error);
        }
    }
);

userRouter.post(
    '/decline-friend-request',
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { friendRequestId } = req.body;
            await userService.declineFriendRequest(
                '6b23c117e4f9ec9511572174',
                friendRequestId
            );
            res.sendStatus(204);
        } catch (error) {
            next(error);
        }
    }
);

userRouter.post(
    '/delete-friend-request',
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { friendRequestId } = req.body;
            await userService.deleteFriendRequest(
                '6b23c117e4f9ec9511572174',
                friendRequestId
            );
            res.sendStatus(204);
        } catch (error) {
            next(error);
        }
    }
);
