import  mongoose from "mongoose";
import {env} from "../common/config/env";

mongoose.connect(env.db.url);


