import mongoose, { Schema } from "mongoose";



const multiperuser = new Schema({

    name :{
    type : String,
    require : true
},
password:{
    type : String,
    require : true
},
sleep :{
    type : Boolean,
    default : true
},
power : {
    type : String,
    enum : ["of" , "on"],
    default : "on"
},
mainuserid:{
    type : mongoose.Schema.Types.ObjectId ,
    ref : "User"
},
childuser : {
    type : Boolean,
    default : true
}

})


export const Multperuser = mongoose.model("Multperuser" , multiperuser );
