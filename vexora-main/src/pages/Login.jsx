import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { auth } from "../firebase";

import {
  signInWithEmailAndPassword
} from "firebase/auth";

function Login() {

  const navigate = useNavigate();

  const [loading,setLoading] = useState(false);

  const [form,setForm] = useState({
    email:"",
    password:""
  });

  function handleChange(e){

    setForm({
      ...form,
      [e.target.name]:e.target.value
    });

  }

  async function login(){

    if(
      !form.email ||
      !form.password
    ){
      alert("Fill all fields");
      return;
    }

    try{

      setLoading(true);

      // FIREBASE LOGIN
      await signInWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

      // ADMIN LOGIN
      if(
        form.email === "admin@gmail.com"
      ){

        navigate("/admin");

      }else{

        navigate("/dashboard");

      }

    }catch(error){

      alert(error.message);

    }finally{

      setLoading(false);

    }

  }

  return (

    <div className="container flex center fade">

      <div
        className="glass"
        style={{
          width:"100%",
          maxWidth:"450px",
          padding:"35px"
        }}
      >

        <h1
          className="title"
          style={{
            textAlign:"center",
            marginBottom:"25px"
          }}
        >
          Welcome Back to <span className="red">VEXORA</span>
        </h1>

        <input
          className="input"
          type="email"
          placeholder="Email"
          name="email"
          onChange={handleChange}
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          name="password"
          onChange={handleChange}
        />

        <button
          className="btn"
          onClick={login}
          style={{
            width:"100%",
            marginTop:"20px"
          }}
        >

          {
            loading
            ? "Logging In..."
            : "Login"
          }

        </button>

      </div>

    </div>

  );
}

export default Login;