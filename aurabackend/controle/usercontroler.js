import { User } from "../module/user.module.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import cookieParser from "cookie-parser";
import e from "express";
import { Multperuser } from "../module/multiperuser.js";
import getdatauri from "../utile/datauri.js";
import cloudinary from "../utile/cloudinery.js";
import { Wallapaper } from "../module/wallapaper.js";
const app = e();
app.use(cookieParser());

const register = async (req, res) => {

    try {

        const { name, password } = req.body;

        if (!name || !password) {
            console.log("name and password is require =>");
            return res.status(200).json({ message: "name and password is require", status: 404 });
        }

        const user = await User.findOne({ name }).select("-password")

        if (user) {
            return res.status(200).json({ message: "user with this name already exit try different name", status: 404 });
        }

        const hashpassword = await bcrypt.hash(password, 10);


        const newuser = await User.create({

            name,
            password: hashpassword

        })

        const registeruser = await User.findOne({ name });

        // if(registeruser.power == "of"){
        //    registeruser.power = "on"
        //    await registeruser.save(); 
        // }

        console.log(newuser);

        return res.status(200).json({ message: "your computer is turning on ", user: registeruser });




    } catch (error) {
        console.log("error on register ::>", error)
    }

}

//eske baad login page per jayega 

const login = async (req, res) => {

    try {

        //user khudse user name and password dalega or ye page black screen and a turn on button
        const { name, password } = req.body;
        if (!name || !password) {
            return res.status(400).json({ message: "password and name in required ", status: 404 })
        }
        const user = await User.findOne({ name })

        if (!user) {
            return res.status(400).json({ message: "password and name in incorrect ", status: 404 })
        }
const verify = await bcrypt.compare(password, user.password);

        if (!verify) {
            return res.status(400).json({ message: "name and password in incorrect  ", ststus: 404 })
        }

        if (user.power == "of") {
            user.power = "on"
            await user.save();
        }
        const token = jwt.sign({
            id: user._id,
            name: user.name
        }, `${process.env.JWT_KEY}`, { expiresIn: "2d" })

        res.cookie("token", token, {
            httpOnly: true,
            sameSite: 'strict',
            maxAge: 1 * 24 * 60 * 60 * 1000
        })
        const loginuser = await User.findOne({ name }).select("-password");
        // if(loginuser.sleep){
        //  loginuser.sleep = false
        //     await loginuser.save();
        // }
        return res.status(200).json({ message: "user successfully login ", status: 200, user: loginuser });

    } catch (error) {
        console.log("error in user login :", error);

    }
}

//sleep page 

const loginandsleep = async (req, res) => {

    try {

        const userid = req.id

        const username = await User.findOne({ _id: userid });

        if (!username) {
            return res.status(200).json({ message: "user was not found" });

        }


        const name = username.name;

        if (!name) {

            return res.status(200).json({ message: "user name was not found" });

        }

        const { password } = req.body;

        if (!name || !password) {
            return res.status(400).json({ message: "password and name in required ", status: 404 })
        }

        const user = await User.findOne({ name })

        if (!user) {
            return res.status(400).json({ message: "password and name in incorrect ", status: 404 })
        }

        if (user.power == "of") {
            return res.status(400).json({ message: "computer should power on" });
        }


        const verify = await bcrypt.compare(password, user.password);


        if (!verify) {
            return res.status(400).json({ message: "name and password in incorrect", ststus: 404 })
        }


        const loginuser = await User.findOne({ name }).select("-password");
        if (loginuser.sleep) {
            loginuser.sleep = false
            await loginuser.save();
        }

        return res.status(200).json({ message: "user successfully login", status: 200, user: loginuser });


    } catch (error) {
        console.log("error in user login :", error);

    }

}

const sleepbutton = async (req, res) => {


    try {

        const userid = req.id;


        if (!userid) {
            return res.status(200).json({ message: "sleep and userid is required :", status: 401 })
        }

        const user = await User.findOne({ _id: userid })

        if (!user) {
            return res.status(400).json({ message: "user not found ", status: 404 })
        }

        if (user.sleep == false) {
            user.sleep = true;
            await user.save()
        }

        return res.status(200).json({ message: "computer is on sleep mode ", });


    } catch (error) {
        console.log("error on sleep in backend =>", error);
    }

}


const logoutandsutdown = async (req, res) => {


    try {

        const userid = req.id;


        if (!userid) {
            return res.status(200).json({ message: "userid is required :", status: 401 })
        }



        const user = await User.findOne({ _id: userid })

        if (!user) {
            return res.status(400).json({ message: "user not found ", status: 404 })
        }


        if (user.power == "on") {
            user.power = "of";
            user.sleep = true
            await user.save()
        }

        res.clearCookie("token");

        return res.status(200).json({ message: "computer is power off", });


    } catch (error) {
        console.log("error on logoutandsutdown in backend =>", error);
    }
}


const createmultiperuser = async (req, res) => {
    try {
        const { name, password } = req.body;
        const mainuserid = req.id;

        if (!name || !password) {
            console.log("name and password are required");
            return res.status(400).json({ message: "Name and password are required", status: 400 });
        }

        const existingUser = await Multperuser.findOne({ name });
        if (existingUser) {
            return res.status(400).json({ message: "User with this name already exists", status: 400 });
        }

        const hashpassword = await bcrypt.hash(password, 10);


        const newuser = await Multperuser.create({
            name,
            password: hashpassword,
            mainuserid
        });


        await User.updateOne(
            { _id: mainuserid },
            { $push: { childuser: newuser._id } }
        );

        return res.status(200).json({ message: "User created successfully" });

    } catch (error) {
        console.log("Error while creating child-user:", error);
        return res.status(500).json({ message: "Internal server error", status: 500 });
    }
};



const featchingchilduser = async (req, res) => {


    try {
        const mainuserid = req.id;

        const mainuser = await User.findById(mainuserid).populate({
            path: 'childuser'
        });


        if (!mainuser) {
            return res.status(200).json({ message: "mainuser not found " });
        }

        const childuser = mainuser.childuser.filter(childuser => childuser !== null);


        res.status(200).json({ message: "fetching child user successfully:", childuser });
    } catch (error) {
        console.log("error on fetching child user in beckend ::> ", error);
    }


}


const childUserLogin = async (req, res) => {
    try {
        const { name, password } = req.body;

        if (!name || !password) {
            return res.status(400).json({ message: "Name and password required" });
        }

        const childUser = await Multperuser.findOne({ name });
        if (!childUser) {
            return res.status(404).json({ message: "Child user not found" });
        }

        const isMatch = await bcrypt.compare(password, childUser.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        res.clearCookie("token");

        const token = jwt.sign({ id: childUser._id }, process.env.JWT_KEY, {
            expiresIn: "1d",
        });

       
    const childusertoken = req.cookies.childusertoken;


if(!childusertoken){
  res.cookie("childusertoken", token, {
            httpOnly: true,
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000,
        });
}
      

        return res.status(200).json({ message: "Child user logged in successfully" });

    } catch (error) {
        console.error("Child user login error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};


const allwallapaper = async (req, res) => {
  try {
    const userid = req.id; 
    const wallapaper = req.file; 

    if (!wallapaper) {
      return res.status(400).json({ message: "No wallpaper file provided" });
    }

   const fileuri = getdatauri(wallapaper);
const cloudresponce = await cloudinary.uploader.upload(fileuri);

  
    const createwallapaper = await Wallapaper.create({
      url: cloudresponce.secure_url,
      uploadby: userid
    });


    const user = await User.findById(userid);
    const uploadwallapaper = await Wallapaper.findOne({url:cloudresponce.secure_url});

    if(!user){
        return res.status(200).json({message : "user not found :"});

    }

    if(!uploadwallapaper){
        return res.status(200).json({message : "uploadwallapaper not found :"});

    }

    user.allwallapaper.push(uploadwallapaper._id);


await user.save();

    return res.status(200).json({
      message: "Wallpaper added successfully",
      addwallapaper: createwallapaper
    });

  } catch (error) {
    console.error("Error in storing wallpaper in Cloudinary:", error);
    return res.status(500).json({ message: "Server error uploading wallpaper" });
  }
};


const showingwallapaperonuserscreen = async (req , res )=>{

const userid = req.id;

const user = await User.findById(userid).populate({
            path: 'allwallapaper',
            select :"_id url uploadby"
        });

if(!user){
    return res.status(200).json("user not found")
}


return res.status(200).json({message : "show wallapaper succeccfully " , allwallapaper :user });

}


const setwallapaperonscreen = async (req , res )=>{


    const {id} = req.params;

    const wallapaper = await Wallapaper.findOne({_id:id})

    if(!wallapaper){
        return res.status(200).json({message:"no wallapaper found"})
    }

    const wallapaperurl =  wallapaper.url;

return res.status(200).json({message :"wallapaper set " , wallapaperurl });

}

export { register, login, loginandsleep, sleepbutton, logoutandsutdown, createmultiperuser, featchingchilduser, childUserLogin , allwallapaper , showingwallapaperonuserscreen,setwallapaperonscreen};





































