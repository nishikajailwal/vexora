import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { auth } from "../firebase";

import {
  createUserWithEmailAndPassword
} from "firebase/auth";

function Register() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name:"",
    age:"",
    gender:"Male",
    height:"",
    weight:"",
    goal:"Muscle Gain",
    diet:"Vegetarian",
    experience:"Beginner",
    email:"",
    password:""
  });

  function handleChange(e){
    setForm({
      ...form,
      [e.target.name]:e.target.value
    });
  }

  async function register(){

    if(
      !form.name ||
      !form.email ||
      !form.password
    ){
      alert("Fill all required fields");
      return;
    }

    try{

      setLoading(true);

      // FIREBASE AUTH
      const userCredential =
      await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

      const user = userCredential.user;

      // SAVE USER DATA
    const newUser = {

  name:form.name,
  age:form.age,
  gender:form.gender,
  height:form.height,
  weight:form.weight,
  goal:form.goal,
  diet:form.diet,
  experience:form.experience,
  email:form.email,

  xp:0,
  streak:0,
  tier:"Bronze III"

};

// CURRENT USER
localStorage.setItem(
  "userData",
  JSON.stringify(newUser)
);

// ALL USERS
const allUsers =
  JSON.parse(
    localStorage.getItem("allUsers")
  ) || [];

// CHECK DUPLICATE
const exists =
  allUsers.find(
    user => user.email === newUser.email
  );

if(!exists){

  allUsers.push(newUser);

}

localStorage.setItem(
  "allUsers",
  JSON.stringify(allUsers)
);

      alert("Registration Successful 🔥");

      navigate("/dashboard");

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
          maxWidth:"500px",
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
          Join <span className="red">VEXORA</span>
        </h1>

        {/* INPUTS */}

        <input
          className="input"
          placeholder="Full Name"
          name="name"
          onChange={handleChange}
        />

        <input
          className="input"
          type="number"
          placeholder="Age"
          name="age"
          onChange={handleChange}
        />

        <select
          className="input"
          name="gender"
          onChange={handleChange}
        >
          <option>Male</option>
          <option>Female</option>
        </select>

        <input
          className="input"
          type="number"
          placeholder="Height (cm)"
          name="height"
          onChange={handleChange}
        />

        <input
          className="input"
          type="number"
          placeholder="Weight (kg)"
          name="weight"
          onChange={handleChange}
        />

        <select
          className="input"
          name="goal"
          onChange={handleChange}
        >
          <option>Muscle Gain</option>
          <option>Fat Loss</option>
        </select>

        <select
          className="input"
          name="diet"
          onChange={handleChange}
        >
          <option>Vegetarian</option>
          <option>Non-Vegetarian</option>
        </select>

        <select
          className="input"
          name="experience"
          onChange={handleChange}
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>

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
          onClick={register}
          style={{
            width:"100%",
            marginTop:"20px"
          }}
        >

          {
            loading
            ? "Creating Account..."
            : "Register"
          }

        </button>

      </div>

    </div>

  );
}

export default Register;