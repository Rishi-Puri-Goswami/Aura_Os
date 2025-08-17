import React, { useEffect, useState } from 'react';
import image from "../../assets/home.jpg"
import weather from "../../assets/weather.png"
import image2 from "../../assets/window.png"
import image3 from "../../assets/searchimage.png"
import image4 from "../../assets/wifi.png"
import { IoWifi } from "react-icons/io5";
import { IoVolumeHighOutline } from "react-icons/io5";
import { IoBatteryHalf } from "react-icons/io5";
import { IoIosArrowUp } from "react-icons/io";

const Footer = () => {
      const [show, setshow] = useState(false);

  
  const border = {
    borderBottom: show ? "0.1px solid #3f3f3f" : "none",
    borderLeft: show ? "0.1px solid #3f3f3f" : "none",
     borderRight: show ? "0.1px solid #3f3f3f" : "none"
  };

  return (
    <div><div className=' w-full  flex backdrop-blur-3xl bg-[#242424f2] h-[5.6%] absolute border-t-[0.5px] border-[#72727287] bottom-0 left-0'>
<div className=' h-full p-[2px] w-[7%] flex   pl-2'>
<img src={weather}  className='object-cover object-center ml-1   h-full' alt=""   />
<div className='flex-col text-white text-[13.5px] leading-[18px] pt-1 '>
  <div >
  32°C
  </div>
<div >
  Haze
</div>
</div>

</div>


<div className='h-full w-[76%]  flex relative p-2 items-center '> 


  <div className='flex absolute hover:bg-[#615f5f44] active:scale-[0.9] p-1 rounded-md left-[27%] '>

<img src={image2} className='h-[38px]    object-center' alt="" />
  </div>

  <div  onFocus={()=>setshow(true) } onBlur={()=> setshow(false)} className={`h-[65%]  justify-between backdrop-blur-3xl  border-t-[0.2px]   border-[${show?"0.2px" : null}]  border-neutral-500      ${show? "bg-[#2b2a2a53]" : "bg-[#3f3f3f]"}    hover:bg-[${show? null : "#96969654"}]    w-[20%] rounded-2xl absolute left-[31%] py-1 flex items-center    `}
    
  style={border}
  >

<div className='   pl-2   rounded-2xl   w-[18%]'>


  <svg
    onClick={()=> setClicked(!clicked)}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="none"
    stroke={show ? '#00aaff' : '#d7dcdf'}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
  >
    <circle
    cx="11"
    cy="11"
    r="6"
    fill={show ? '#484546' : '#626465'}
    style={{ transition: 'all 0.3s ease' }}
    />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>

</div>
<input type='text' placeholder='Search'  className=' bg-transparent text-white  placeholder:text-[16px] placeholder:font-semibold placeholder:text-[#cacaca] outline-none h-full   w-[70%] '>

</input >

<div  className='  h-[35px]  rounded-2xl w-[30%] mr-1  '>
<img src={image3}  className='object-fill object-center h-full ' alt="" />
</div>

 </div>


</div>

<div className='h-full p-1 w-[18.6%] flex justify-between '>

<div className=' h-full backdrop-blur-3xl hover:bg-[#615f5f37] flex items-center justify-center  p-2 rounded-md '>
<IoIosArrowUp className='text-white text-[20px]' />
</div>

<div className=' h-full backdrop-blur-3xl hover:bg-[#615f5f37]  p-3 text-white  text-[13px] flex items-center justify-center flex-col  rounded-md '>
  <div>

ENG 
  </div>
<div>

IN
</div>
</div>


<div className='h-full backdrop-blur-3xl hover:bg-[#615f5f37] justify-between w-[88px] p-[6px] rounded-md flex items-center '>
<div>

<IoWifi className='text-white text-[22px]' />
</div>
<div className='' >
  <IoVolumeHighOutline   className='text-white text-[22px]' />
</div>
<div>
  <IoBatteryHalf className='text-white text-[22px]' />
</div>
</div>



<div className='h-full backdrop-blur-3xl hover:bg-[#615f5f37] p-1 flex flex-col text-white text-[13px] items-end  w-[95px] mr-3 pr-2   rounded-md '>
  <div className='flex ' >
  00:17:28
  </div>
  <div>
  19-05-2025
  </div>
</div>

</div>


</div>

 </div>
  )
}

export default Footer