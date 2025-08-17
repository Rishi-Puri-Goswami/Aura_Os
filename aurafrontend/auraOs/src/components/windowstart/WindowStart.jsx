import React, { useEffect, useState } from 'react'
import image from '../../assets/Asualogo.jpg'
import { useNavigate} from 'react-router-dom'
import { motion } from "framer-motion"



const WindowStart = () => {

  const navigate = useNavigate();


const [showasus, setshowasus] = useState(null);
  useEffect(() => {

  setTimeout(() => {
      setshowasus("2");
    }, 2000);
    

  setTimeout(() => {
  navigate("/login"); 
  }, 4000);


}, [])


  return (
    <motion.div 

            initial={{ opacity: 1, scale: 1 }}
            animate={showasus === "2" ? { opacity: 0} : { opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.5 }}
    
    

    className='h-screen w-full flex items-center justify-center  '>
      <img src={image} className='h-[20%] w-[40%] object-cover  ' alt="ASUA Logo" />
    </motion.div>
  )
}

export default WindowStart
