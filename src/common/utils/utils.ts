import jwt from "jsonwebtoken";
import {env} from "../config/env";

type TUnit = 'm'|'h'|'d'|'s'|'w';

export function toSeconds(time:number , unit:TUnit){
    switch (unit){
        case 'm':
            return time * 60  ;
        case 'h':
            return time * 60 *60 ;
        case 'd':
            return time * 24 * 60 * 60 ;
        case 'w':
            return time * 7 * 24 * 60 * 60 ;
        case's':
            return time ;
    }

}

export function toMs(time:number , unit:TUnit){
    switch (unit){
        case 'm':
            return time * 60 * 1000;
        case 'h':
            return time * 60 *60 *1000;
        case 'd':
            return time * 24 * 60 * 60 * 1000;
        case's':
            return time *1000;
    }

}

export function generateAccessToken(payload:{sub:string,userName:string}){
    return jwt.sign(payload,env.jwt.accessSecret,{expiresIn:'1h'});
}

export function generateRefreshToken(payload:{sub:string,userName:string}){
    return jwt.sign(payload,env.jwt.refreshSecret,{expiresIn:'1d'});
}