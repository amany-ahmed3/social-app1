import nodemailer from 'nodemailer';
import {env} from "../config/env";

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user:env.nodemailer.user,
        pass:env.nodemailer.password,
    }
});
interface MailOptions {
   to:string;
   title:string;
   body:string;
}

export  function sendEmail(data:MailOptions) {
    return  transporter.sendMail({
        from: env.nodemailer.user,
        to:data.to,
        subject:data.title,
        html:data.body,
    });
}
