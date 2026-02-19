import axios from 'axios';
import React, { useState } from 'react';

const Login = () => {
    const [data,setdata]=useState({
        username:" ",
        password:" "
    })
    const handlechange=(e)=>{
        setdata({...data,[e.target.name]:e.target.value});
    }
    const submit=async(e)=>{
        e.preventDefault();
        try{
            const res=await axios.post("http://localhost:4000/Login") ;
            console.log(res);
            alert("login  success");
        }
        catch(err){
            console.log("err");
        }

    }
  return (
    <div className='h-194 w-full bg-amber-400 flex justify-center items-center' >
        <div className='h-80 w-70 bg-amber-200 '>
            <div className='h-15 items-center w-full  flex justify-center'><h1>Welcome</h1></div>
            <div className='h-50 w-full  p-10'>
                <div name="username" value={data.username} onChange={handlechange}>username <input type="text" className='w-full h-7 bg-amber-50'/></div>
                <div name="password" value={data.pasword} onChange={handlechange}>password <input type="text" className='w-full h-7 bg-amber-50'/></div>
            </div>
            <div className='h-13 w-full flex justify-center items-center'>
                <div className='h-8 w-14 bg-red-50 flex justify-center items-center' type='submit' >Login</div>
                </div>
        </div>
    </div>
  );
};

export default Login;