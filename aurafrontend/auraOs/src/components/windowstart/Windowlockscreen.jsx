import React, { useEffect, useRef, useState } from 'react'
import image from "../../assets/lockpage.jpeg"
import { LiaSearchSolid } from "react-icons/lia";
import { SlLocationPin } from "react-icons/sl";
import image2 from "../../assets/profile.jpg"
import { motion } from "framer-motion";
const Windowlockscreen = () => {

  const [showloign, setshowloign] = useState(false)
  const [password , setpassword] = useState("");
  const inputtype = useRef(null);
  useEffect(() => {







    const handelkeybord = (e)=>{
      const key = e.code ;
      

    if(showloign == true|| inputtype.current ){
  
  inputtype.current.focus();

}

if(key != ""){
  console.log(e.key);
  setshowloign(true)
}





 
}


window.addEventListener("keydown" , handelkeybord);


  

  }, [])
  




  return (
    <div className='bg-black flex h-screen w-full items-center justify-center'>

<img src={image} alt="#" className='object-cover  object-center h-screen w-full'  />




<div className=' text-white p-4 h-[17%] w-[20%] justify-center absolute flex-col text-center top-7 left-7 '>


  <div className='  h-[50px] flex  items-center rounded-lg   flex-col '>
    <div className='backdrop-blur-2xl  py-2 bg-[#000000ab] opacity-[80%] px-2 rounded-xl '> 
<LiaSearchSolid className='text-[27px] ' />

    </div>

  </div>
  <div className='text-[18px] tracking-tighter leading-[1.2]  mt-3 font-medium'>
    Navagio Beach in Greece is famous for its clear blue waters and the iconic shipwreck on its white sands
  </div>
</div>

<div className=' text-white p-4 h-[17%] w-[20%] justify-center absolute flex-col text-center top-7 right-7 '>


  <div className='  h-[50px] flex  items-center rounded-lg   flex-col '>
    <div className='backdrop-blur-2xl  py-2 bg-[#000000ab] opacity-[80%] px-2 rounded-xl '> 

<SlLocationPin className='text-[27px] ' />
    </div>

  </div>
  <div className='text-[18px] tracking-tighter leading-[1.2]  mt-3 font-medium'>
    Navagio Beach in Greece is famous for its clear blue waters and the iconic shipwreck on its white sands
  </div>
</div>


<div className='w-[40%] text-center h-[30%] text-white   flex flex-col absolute  top-[140px]'>

<div className='text-[130px] font-semibold' >
  00:56
</div>
<div className='text-[22px] -mt-[15px]'>
  Thursday, 15 May
</div>
</div>

<div className=' text-white p-4 h-[17%] w-[20%] justify-center absolute flex-col text-center bottom-80 '>


  <div className='  h-[50px] flex  items-center rounded-lg   flex-col '>
    <div className='backdrop-blur-2xl  py-2 bg-[#000000ab] opacity-[80%] px-2 rounded-xl '> 
<LiaSearchSolid className='text-[27px] ' />

    </div>

  </div>
  <div className='text-[18px] tracking-tighter leading-[1.2]  mt-3 font-medium'>
    Navagio Beach in Greece is famous for its clear blue waters and the iconic shipwreck on 
  </div>
</div>



{/* 
<div className=' flex gap-3 absolute left-[200px] w-[79%] h-[17%]  bottom-20 '>


<div className=' h-[100%] w-[30%] backdrop-blur-3xl rounded-lg bg-[#0000003f] flex '>

</div>
<div className=' h-[100%] w-[30%] backdrop-blur-3xl rounded-lg bg-[#0000003f] flex '>

</div>
<div className=' h-[100%] w-[30%] backdrop-blur-3xl rounded-lg bg-[#0000003f] flex '>

</div>
<div className=' h-[100%] w-[30%] backdrop-blur-3xl rounded-lg bg-[#0000003f] flex '>

</div>


</div> */}

{

showloign == true && 
 <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="absolute h-screen w-full backdrop-blur-3xl flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="absolute h-[50%] w-[40%] flex flex-col items-center"
      >
        <div className="max-h-[216px] max-w-[216px] relative rounded-full bg-white overflow-hidden mb-3">
          <img src={image2} className="object-center h-full w-full" alt="Profile" />
        </div>
        <div className="text-3xl font-semibold mb-8 text-white">RONIT</div>
        <form action="">
          <input
          ref={inputtype}
          onChange={(e)=> setpassword(e.target.value)}
          value={password}
            type="password"
            placeholder="Password"
            className="h-[4vh] text-white w-[18vw] p-2 placeholder:text-white border-b-2 outline-none border-b-[#1f97e7] border-t-2 border-x-2 border-x-neutral-500 border-t-neutral-500 backdrop-blur-3xl  bg-[#0000005d]"
          />
        </form>
      </motion.div>
    </motion.div>
}
  





    </div>
  )
}

export default Windowlockscreen



