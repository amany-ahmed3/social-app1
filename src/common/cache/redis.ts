import Redis from 'ioredis';
import {env} from "../config/env";

// establish connection on redis
const redis = new Redis(env.redis.url);

function get(key:string):Promise<string | null>{
    return redis.get(key);
}

function set(key:string ,value:string, ttl?:number):Promise<string> {
 if(ttl) return redis.set(key,value,'EX',ttl);
 return redis.set(key,value);
}

function del(key:string):Promise<number>{
return redis.del(key);
}

export const cache= {
    get,
    set,
    del
}
export  default cache;