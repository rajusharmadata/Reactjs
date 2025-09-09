import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { IoMdEye } from "react-icons/io";
import { IoIosEyeOff } from "react-icons/io";

function Signup() {
  let navigate = useNavigate();
  const [isvisible, setisvisible] = useState(false);
  const[confurmpass,setconfurmpass] = useState(false);

  const [singupdataa, setsingupdataa] = useState({
    username: "",
    name:"",
    email: "",
    password: "",
    conformpassword:"",
  });
  function changeHanler(event) {
    const { name, value } = event.target;
    console.log(singupdataa);
    setsingupdataa((preves) => {
      return {
        ...preves,
        [name]: value,
      };
    });
  }

  const submitHandler = (event) => {
    event.preventDefault();
    console.log(singupdataa);
    toast.success("Singup Succesfully");
    navigate("/login");
   
  };

  function isvisibleHandler() {
    setisvisible(!isvisible);
  }
  function confurmpasswordHanler(){
    setconfurmpass(!confurmpass);
  }
  return (
    <div className="flex justify-center items-center w-full min-h-screen ">
      <div className="bg-gray-50 w-full	max-w-md px-12  py-8  rounded  shadow-xl">
        <h1 className="text-center text-black text-2xl font-bold pb-2.5">
          Singup
        </h1>
        <form action="" onSubmit={submitHandler}>
          <label htmlFor="username" className="">
            username
          </label>
          <br />
          <input
            type="text"
            placeholder="username"
            id="username"
            onChange={changeHanler}
            name="username"
            value={singupdataa.username}
            required
            className="w-full border-2 border-gray-500 rounded p-2 focus:outline-none"
          />
          <br />
          <label htmlFor="name" className="">
            name
          </label>
          <br />
          <input
            type="text"
            placeholder="name"
            id="name"
            onChange={changeHanler}
            name="name"
            value={singupdataa.name}
            required
            className="w-full border-2 border-gray-500 rounded p-2 focus:outline-none"
          />
          
          
           <br />
          <label htmlFor="email">email</label>
          <br />
          <input
            type="email"
            placeholder="email"
            id="email"
            onChange={changeHanler}
            name="email"
            value={singupdataa.email}
            required
            className="w-full border border-black rounded p-2 focus:outline-none"
          />
          <br />
          <label htmlFor="password">password</label>
          <br />
          <div className="flex gap-1  border-2 border-gray-500 justify-center items-center rounded">
            <input
              type= {isvisible?"password":"text"}
              placeholder="password"
              id="password"
              onChange={changeHanler}
              name="password"
              value={singupdataa.password}
              className="w-full rounded p-2 focus:outline-none"
              required
            />
            <span className="px-2 cursor-pointer" onClick={isvisibleHandler}>
              {isvisible ? <IoMdEye size={15} /> : <IoIosEyeOff size={15} />}
            </span>
          </div>
          
          <label htmlFor="conformpassword">conform password</label>
          
          <div className="flex gap-1  border-2 border-gray-500 justify-center items-center rounded">
            <input
              type= {confurmpass?"password":"text"}
              placeholder="conformpassword"
              id="conformpassword"
              onChange={changeHanler}
              name="conformpassword"
              value={singupdataa.pasconformpasswordsword}
              className="w-full rounded p-2 focus:outline-none"
              required
            />
            <span className="px-2 cursor-pointer" onClick={confurmpasswordHanler}>
              {confurmpass ? <IoMdEye size={15} /> : <IoIosEyeOff size={15} />}
            </span>
          </div>

          <br />
          <button className="bg-blue-500 w-full  my-9 py-1.5 rounded text-white items-center">
            submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
