import React, { useEffect, useState } from 'react';
import image from "../../assets/home.jpg"
import Footer from './Footer';
import { FaFolder } from "react-icons/fa";
import {FlatTree, motion} from "framer-motion";
import { useRef } from 'react';
import axios from "axios"
const Windowhome = () => {






useEffect(() => {
  const fetchWallpaper = async () => {
    try {
      const response = await axios.get('http://localhost:3000/user/showingwallapaperonuserscreen', {
        withCredentials: true,
      });

      if (response) {
        console.log("Wallpaper data:", response.data);
      }
    } catch (error) {
      console.log("Error fetching wallpaper in frontend ::>", error);
    }
  };

  fetchWallpaper();
}, []);














const ref = useRef(null)
const [showfilediv, setshowfilediv] = useState(false)
const [fullscreen, setfullscreen] = useState(false)

  return (
    <div ref={ref} className="w-full first h-screen">
      <div>
        <img src={image} className='h-screen w-full object-fill object-center' alt="" />

        <motion.div
          drag
          dragConstraints={ref}
          transition={{ duration: 0.5, ease: "easeOut" }}
          onDoubleClick={()=> setshowfilediv(!showfilediv)}
          
          className='hover:bg-[#c7c6c646] h-[8%] w-[5%] text-white flex-col flex absolute top-3 left-3 items-center justify-center rounded-md '
        >
          <FaFolder className='text-4xl text-yellow-400' />
          <div className='text-[14px]'>
            Wallapaper
          </div>
        </motion.div>

        <Footer />
      </div>





{
  showfilediv&&
  (<motion.div 
  drag
          dragConstraints={ref}
  className={` ${fullscreen ? "h-[90vh] w-[90vw]" : "h-[40vh] w-[40vw]"} p-3  bg-[#191919] top-60 flex-col left-52 flex absolute `}>
<div className='h-8 w-full bg-black flex absolute left-0 top-0  justify-end'>
<div className='h-full w-[14%] flex'>
  <div className=' flex items-center text-2xl h-full w-[40%] text-white  justify-center'>
-
  </div>
   <div onClick={()=>setfullscreen(!fullscreen)} className=' flex items-center text-2xl h-full w-[40%] text-white  justify-center'>
0
  </div>
  <div onClick={()=> setshowfilediv(false)} className=' flex items-center text-2xl h-full w-[40%] text-white justify-center'>
x
  </div>
</div>
</div>




<div className='w-full h-[96%] flex gap-3 mt-8'>

<div className='h-[100px] w-[100px] bg-[#55555557] rounded-sm '>

</div>
 


</div>





  </motion.div>)
}


    </div>






  );
};





export default Windowhome;
