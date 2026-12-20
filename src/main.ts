import express from 'express';
import { globalErrorHandler} from "./common/error/error";
import './db/connection';
import {authRouter} from "./modules/auth/auth.controller";
import {userRouter}from './modules/user/user.controller';
const app = express();


app.use(express.json());
app.use(globalErrorHandler)
app.use('/api/auth',authRouter);
app.use('/api/user',userRouter);


app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})