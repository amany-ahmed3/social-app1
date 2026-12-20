import 'dotenv/config';
export const env= {

    db:{url: process.env.DB_URL as string},
    jwt:{accessSecret: process.env.JWT_ACCESS_SECRET as string,
        refreshSecret:process.env.JWT_REFRESH_SECRET as string },
    nodemailer:{
        user:process.env.NODEMAILER_MAIL as string,
        password:process.env.NODEMAILER_PASSWORD as string,
    },
    redis:{url:process.env.REDIS_URL as string }
};
