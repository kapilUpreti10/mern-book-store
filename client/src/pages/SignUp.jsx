
import React,{useState} from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import { Alert } from "flowbite-react"

const SignUp = () => {
  const initialFormData = {
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  };
  
  const theme = useSelector(state => state.theme.theme);
  const [alert, setAlert] = useState({ type: "", message: "" });
  const [formData, setFormData] = useState(initialFormData);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({...formData, [e.target.id]: e.target.value.trim()});
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setAlert({ type: "", message: "" });
  };

  const submitForm = async (e) => {
    e.preventDefault();
    try {
      if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
        setAlert({ type: "error", message: "Please fill all the fields" });
        console.error("Please fill all the fields");
        return;
      }
      const response = await fetch("/api/v1/users/user/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });
      
      console.log(response);
      if (response.ok) {
        setAlert({ type: "success", message: "Signup successful" });
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        setAlert({ type: "error", message: "Signup failed" });
        console.error("Signup failed");
      }
    } catch (err) {
      console.error("Error in sending data", err);
    }
  };

  return (
    <div className='flex flex-col items-center mx-3  md:flex-row md:justify-around '>
      <div className='md:max-w-sm lg:max-w-md md:ml-10'>
         <h1 className='text-2xl text-center font-semibold bg-gradient-to-r from-pink-500 to-orange-500'>Kapils Book</h1>
         <p className='text-lg mt-5 '>Welcome to Kapils Book Store. This is one of the most popular online book selling app in the entire Nepal. Explore your journey and love with book by simply signing up here below</p>
      </div>
      <div className="md:mt-20 rounded-lg shadow-md p-8 max-w-sm md:max-w-md w-full my-10 md:ml-10 ">
        <h2 className="text-2xl font-bold mb-6">Signup Form</h2>
        <form action="#" method="POST" className={`${theme==="dark"? "text-black":""}`} >
          <div className="mb-4">
            <label htmlFor="name" className="block font-bold mb-1">Name:</label>
            <input type="text" id="name" name="name" value={formData.name} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-blue-500" required placeholder='Kapil Upreti' onChange={handleChange}/>
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block font-bold mb-1">Email:</label>
            <input type="email" id="email" name="email" value={formData.email} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-blue-500" required placeholder='example@gamil.com' onChange={handleChange}/>
          </div>
          <div className="mb-4">
            <label htmlFor="password" className="block font-bold mb-1">Password:</label>
            <input type="password" id="password" name="password" value={formData.password} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-blue-500" required placeholder='********' onChange={handleChange}/>
          </div>
          <div className="mb-4">
            <label htmlFor="confirmPassword" className="block font-bold mb-1">Confirm Password:</label>
            <input type="password" id="confirmPassword" name="confirmPassword" value={formData.confirmPassword} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:border-blue-500" required placeholder='********' onChange={handleChange}/>
          </div>
          <button type='reset' className='bg-red-500  px-4 py-2 rounded-md mr-5 hover:bg-red-600' onClick={resetForm}>Reset</button>
          <button className="bg-blue-500 px-4 py-2 rounded-md hover:bg-blue-600 transition-colors" onClick={submitForm}>Sign Up</button>
        </form>
        {
          alert && <Alert className='mt-4' color={alert.type === "error" ? "failure" : "success"}>
            {alert.message}
          </Alert>
        }
      </div> 
    </div>
  );
};

export default SignUp;
