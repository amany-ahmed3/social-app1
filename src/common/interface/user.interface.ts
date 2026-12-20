 export enum Gender{
    Male=0,
    Female=1
}

 export interface IUser{
    userName:string,
    password:string,
    email:string,
    profilePicPath?:string,
    gender:Gender,
    isVerified:boolean,
}