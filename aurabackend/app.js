import express from "express";
import cors from "cors"
import dotenv from "dotenv"
import dbconnect from "./bdconnect/bd.connect.js"
import userRouter from "./routes/userRouts.js";
import cookieParser from "cookie-parser";
const app = express();
app.use(cookieParser());
dotenv.config({path : "./.env"});
app.use(cors({
  origin: "http://localhost:5173", 
  credentials: true
}));
app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.use("/user", userRouter);


dbconnect().then(()=>{


    app.listen(3000 , (error)=>{

        {!error? console.log("server was listen on port 3000") : console.log("error on listen on port : " , error)}

    })


}).catch((error)=>{


    console.log("problem in app.js file in bdconnection ::>" , error)

})

