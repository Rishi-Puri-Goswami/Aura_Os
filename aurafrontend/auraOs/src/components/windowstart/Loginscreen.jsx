import React from 'react'
import image from "../../assets/mianlogo.png"
import { IoPower } from "react-icons/io5";
const Loginscreen = () => {
  return (
    <div className='h-screen w-full bg-neutral-700 '>

<img src={image} className='h-full w-full object-cover object-center' alt="" />

<div className=' h-full w-full absolute flex items-center justify-center top-0 left-0' >
<div className=' h-[40vh] p-3 backdrop-blur-xl rounded-md bg-[#53535353] w-[30vw]'>
    <div className='text-4xl text-white font-semibold flex items-center justify-center p-4 '>
       WELCOME_TO
       <span className='font-bold'>_AURAOS</span>
    </div>
    <form action="" className='flex flex-col items-center justify-center p-4' >

<input type="text" className='w-full h-9 mt-8  outline-none p-2   border-2 rounded-md  hover:backdrop-blur-3xl focus:bg-[#433f3f71] border-neutral-800 bg-transparent ' placeholder='username' />
<input type="password" className='w-full h-9 mt-4  outline-none p-2   hover:backdrop-blur-3xl border-2 rounded-md  focus:bg-[#433f3f71] border-neutral-800 bg-transparent ' placeholder='password' />
<button className='mt-6 flex active:scale-[0.9] items-center justify-center  h-20 w-20 bg-black rounded-full '>
<IoPower className='text-7xl text-white ' />
</button>

    </form>
</div>
</div>
    </div>
  )
}



export default Loginscreen

