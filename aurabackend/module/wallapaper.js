import mongoose, { mongo, Schema } from "mongoose";


const wallapaperSchema = new Schema({

    url : String,
    uploadby : {
        type : mongoose.Schema.Types.ObjectId ,
        ref : "User"
    }
    
})


export const Wallapaper = mongoose.model("Wallapaper" , wallapaperSchema );

