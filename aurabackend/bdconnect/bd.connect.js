import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config({path : "./.env"});

const dbconnect = async ()=>{

try {
    
   const connect = await mongoose.connect(`${process.env.MONGO_DB_URL}/AuraOS`, {useNewUrlParser: true , useUnifiedTopology: true  });

console.log("mongoodb connect :::> " , connect.connection.host);

} catch (error) {
    console.log("mongodb connect error ==>"  , error)
}

}


export default dbconnect ;



