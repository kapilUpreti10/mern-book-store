import React,{useState} from 'react'
import { useSelector } from 'react-redux'
import { Alert } from "flowbite-react";
import { useNavigate } from 'react-router-dom';
const Login = () => {
  const theme=useSelector(state=>state.theme.theme)
  const [alert,setAlert]=useState({})
const navigate=useNavigate()

  const submitForm=async (e)=>{
    try{
      e.preventDefault()
      const formData={
        email:e.target.email.value,
        password:e.target.password.value
      }
      if(!formData.email || !formData.password){
           setAlert({type:"failure",message:"Plase fill all the fields "})
           console.error("please fill all the fields")
      }
      const response= await fetch("/api/v1/users/user/login",{
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify(formData)
      })
         console.log(response)
         if(response.ok){
          const data=await response.json()
            setAlert("Login successfull")
            setTimeout(()=>{
              navigate("/")
            },2000)
         }
         else{
            setAlert({type:"failure",message:"Login failed"})
            console.error("Login failed")
         }
    }catch(err){
      console.log("Error in sending data",err)
    }
    
  }
  return (
    <div className='flex flex-col items-center mx-3  md:flex-row md:justify-around '>
      <div className='md:max-w-sm lg:max-w-md md:ml-10'>
         <h1 className='text-2xl text-center font-semibold bg-gradient-to-r from-pink-500 to-orange-500'>Kapils Book</h1>
         <p className='text-lg mt-5 '>Welcome back Cheif!! Thanks for creating an account and becoming one of the most luck and talent student</p>
      </div>
      <div className="md:mt-20 rounded-lg shadow-md p-8 max-w-sm md:max-w-md w-full my-10 md:ml-10 ">
  <h2 className="text-2xl font-bold mb-6">Login Form</h2>
  <form action="#" method="POST" className={`${theme==="dark"? "text-black":""}`} >
    <div className="mb-4">
      <label htmlFor="email" className="block font-bold mb-1">Email:</label>
      <input type="email" id="email" name="email" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-blue-500" required placeholder='example@gamil.com'/>
    </div>
    <div className="mb-4">
      <label htmlFor="password" className="block font-bold mb-1">Password:</label>
      <input type="text" id="contact" name="contact" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-blue-500" required placeholder='********'/>
    </div>
    <button type='reset' className='bg-red-500  px-4 py-2 rounded-md mr-5 hover:bg-red-600'>Reset</button>
    <button type="submit" className="bg-blue-500 px-4 py-2 rounded-md hover:bg-blue-600 transition-colors " onSubmit={submitForm}>Sign Up</button>
  </form>
  {alert && <Alert color={`${alert.type==="success"? "success":"failure"}`} className='mt-4'>{alert.message}</Alert>}
  </div> 
    </div>
  )
}

export default Login
