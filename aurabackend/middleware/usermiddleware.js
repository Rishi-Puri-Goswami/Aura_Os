import jwt from "jsonwebtoken";

const isrealuser = async (req ,res , next )=>{

try {
    
    const token = req.cookies.token;

    if(!token){
        res.status(400).json({message : "you have to login" , status : 401});
    }

const verify = await jwt.verify(token , process.env.JWT_KEY);

if(!verify){

    res.status(400).json({message : "invalid user " , status : 402})

}


req.id = verify.id

next();


} catch (error) {
    console.log("error in user middleware => ", error)
}


}


export {isrealuser};

