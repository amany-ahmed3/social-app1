import {NextFunction, Request, Response} from "express";

export class AppError extends Error{
    constructor(message:string ,public  status :number) {
        super(message);
    }
}


export const globalErrorHandler=((err:AppError, req:Request,res:Response, next:NextFunction)=>{
    const status =err.status ||500;
    return res.status(status).json({message:err.message,success:false,stack:err.stack});
})