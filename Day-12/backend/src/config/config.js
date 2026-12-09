import dotenv from 'dotenv'
dotenv.config()

export const config={
    mongodb_uri : process.env.MongoDB_URI,
    jwt_secret_key: process.env.JWT_SECRET_KEY
}