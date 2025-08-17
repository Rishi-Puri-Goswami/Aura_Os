
import {allwallapaper, childUserLogin, createmultiperuser, featchingchilduser, login, loginandsleep, logoutandsutdown, register, setwallapaperonscreen, showingwallapaperonuserscreen, sleepbutton} from "../controle/usercontroler.js";
import upload from "../middleware/multer.js";
import { isrealuser } from "../middleware/usermiddleware.js";
import { Router } from "express";

const userRouter = Router();

userRouter.route("/register").post(register);
userRouter.route("/login").post(login);
userRouter.route("/loginandsleep").post(isrealuser , loginandsleep);
userRouter.route("/sleepbutton").get(isrealuser ,sleepbutton);
userRouter.route("/logoutandsutdown").get(isrealuser ,logoutandsutdown);
userRouter.route("/createmultiperuser").post(isrealuser ,createmultiperuser);
userRouter.route("/featchingchilduser").get(isrealuser ,featchingchilduser);
userRouter.route("/childUserLogin").post(isrealuser , childUserLogin);
userRouter.route("/allwallapaper").post(isrealuser , upload.single('wallapaper') ,allwallapaper );
userRouter.route("/showingwallapaperonuserscreen").get(isrealuser ,showingwallapaperonuserscreen );
userRouter.route("/setwallapaperonscreen/:id").get(isrealuser ,setwallapaperonscreen );



export default userRouter ;


    




