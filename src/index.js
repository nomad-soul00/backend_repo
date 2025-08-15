// require('dotenv').config({path: './env'})

import dotenv from "dotenv";

import mongoose, { connect } from "mongoose";
import { DB_NAME } from "./constant.js";
import connectDb from "./Db/index.js";

dotenv.config({
    path: './env'
})

connectDb()


// (async () => {
//     try {
//         await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
//     } catch (error) {
//         console.error("Error: ", error);
//         throw err
//     }
// })() //IIFE