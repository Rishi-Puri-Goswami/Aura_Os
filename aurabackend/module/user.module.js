import mongoose, { Schema } from "mongoose"

const userSchema = new Schema({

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
    default : "of"
},
childuser:[
    {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Multperuser"
    }
]
,
allwallapaper: [

   {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Wallapaper"
    }
  
],
setwallalpaper :{
    type : mongoose.Schema.Types.ObjectId,
    ref : "Wallapaper"
}





})


export const User = mongoose.model("User",userSchema);




