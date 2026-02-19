import React from 'react';
import { MdKeyboardArrowDown } from "react-icons/md";
import { PiArrowSquareUpRight } from "react-icons/pi";
import { RiMenuLine } from "react-icons/ri";
import { GiTwirlyFlower } from "react-icons/gi";
const Index = () => {
  return (
      <div >
        <div className='flex justify-center pt-5'>
         <div className="h-15 w-219 bg-white flex items-center">
          <div className='h-10 w-12 flex items-center justify-center'><GiTwirlyFlower className='text-3xl'/></div>
          <div className='font-bold text-3xl'>Dapper</div>
          <div className='hidden lg:flex items-center gap-4 text-10xl '>
            <div className='pl-15 flex items-center '>Services <MdKeyboardArrowDown className='text-2xl pt-1' /></div>
            <div className='flex items-center '>Expertise <MdKeyboardArrowDown className='text-2xl pt-1' /></div>
            <div>Cases </div>
            <div className='flex items-center '>Resources <MdKeyboardArrowDown className='text-2xl pt-1' /></div>
            <div>About</div>
            <div className='pl-3'>Careers</div>
            <div className='flex justify-end items-center  pl-9 gap-2'>Talk to us <PiArrowSquareUpRight className=' text-3xl  text-green-600 ' /> </div>
            <div ></div>
          </div>
          <div className='lg:hidden mr-3 ml-auto flex justify-center items-center rounded-1xl bg-green-300 h-10 w-10'><RiMenuLine className='text-2xl ' /></div>
         </div>
        </div>
      </div>
  );
};

export default Index;