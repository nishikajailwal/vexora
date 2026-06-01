import {
  Home,
  Dumbbell,
  Salad,
  Trophy,
  User
} from "lucide-react";

import {
  useEffect,
  useState
} from "react";

import { useNavigate }
from "react-router-dom";

import toast
from "react-hot-toast";

import Loader
from "../components/Loader";

import FloatingAI
from "../components/FloatingAI";

function Dashboard(){

  const navigate =
    useNavigate();

  const [userData,setUserData] =
    useState(null);

  // LOAD USER
  useEffect(() => {

    const currentUser =
      JSON.parse(
        localStorage.getItem(
          "userData"
        )
      );

    if(currentUser){

      setUserData(currentUser);

    }

  }, []);

  // LOADER
  if(userData === null){

    return (
      <div className="container flex center">
        <Loader />
      </div>
    );

  }

  // XP
  const xp =
    userData.xp || 0;

  // LEVEL
  const level =
    Math.floor(xp / 100) + 1;

  // TIER SYSTEM
  function getTier(xp){

    if(xp >= 8000)
      return "Platinum I";

    if(xp >= 6500)
      return "Platinum II";

    if(xp >= 5000)
      return "Platinum III";

    if(xp >= 4000)
      return "Diamond I";

    if(xp >= 3000)
      return "Diamond II";

    if(xp >= 2300)
      return "Diamond III";

    if(xp >= 1800)
      return "Gold I";

    if(xp >= 1400)
      return "Gold II";

    if(xp >= 1000)
      return "Gold III";

    if(xp >= 750)
      return "Silver I";

    if(xp >= 500)
      return "Silver II";

    if(xp >= 350)
      return "Silver III";

    if(xp >= 200)
      return "Bronze I";

    if(xp >= 100)
      return "Bronze II";

    return "Bronze III";

  }

  const tier =
    getTier(xp);

  // XP RING
  const radius = 85;

  const circumference =
    2 * Math.PI * radius;

  const progress =
    (xp % 100) / 100;

  const strokeDashoffset =
    circumference -
    progress * circumference;

  // STATS
  const weight =
    Number(userData.weight) || 0;

  const calories =
    userData.goal === "Muscle Gain"
      ? 2800
      : 2200;

  const protein =
    weight * 2;

  // COMPLETE WORKOUT
  function completeWorkout(){

    const updatedXP =
      xp + 10;

    const updatedUser = {

      ...userData,

      xp:updatedXP,

      streak:
      (userData.streak || 0) + 1,

      tier:getTier(updatedXP)

    };

    // UPDATE CURRENT USER
    localStorage.setItem(
      "userData",
      JSON.stringify(updatedUser)
    );

    // UPDATE ALL USERS
    let allUsers =
      JSON.parse(
        localStorage.getItem("allUsers")
      ) || [];

    allUsers = allUsers.map(user => {

      if(user.email === updatedUser.email){

        return updatedUser;

      }

      return user;

    });

    localStorage.setItem(
      "allUsers",
      JSON.stringify(allUsers)
    );

    // UPDATE UI
    setUserData(updatedUser);

    toast.success(
      "+10 XP Added 🔥"
    );

  }

  return (

    <div className="container fade">

      {/* HERO */}
      <div
        className="glass"
        style={{
          padding:"35px",
          marginBottom:"20px",
          textAlign:"center"
        }}
      >

        <h1 className="title">

          Welcome Back,
          {" "}
          {userData.name}
          {" "}
          🔥

        </h1>

        <p
          style={{
            color:"#aaa",
            marginTop:"10px"
          }}
        >
          Track your fitness journey
        </p>

        {/* XP RING */}
        <div className="ring-wrapper">

          <svg
            width="230"
            height="230"
          >

            {/* BG */}
            <circle
              cx="115"
              cy="115"
              r={radius}
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="12"
              fill="transparent"
            />

            {/* PROGRESS */}
            <circle
              cx="115"
              cy="115"
              r={radius}
              stroke="red"
              strokeWidth="12"
              fill="transparent"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{
                transition:"0.5s"
              }}
              transform="rotate(-90 115 115)"
            />

          </svg>

          {/* CENTER */}
          <div className="ring-content">

            <h1>{level}</h1>

            <p>LEVEL</p>

          </div>

        </div>

        {/* TIER */}
        <h2
          style={{
            marginTop:"15px"
          }}
        >
          {tier} 🏆
        </h2>

        <p
          style={{
            color:"#aaa",
            marginTop:"5px"
          }}
        >
          {xp} XP
        </p>

      </div>

      {/* STATS */}
      <div className="stats-grid">

        <div className="glass stat-card">
          <h2>{weight}kg</h2>
          <p>Weight</p>
        </div>

        <div className="glass stat-card">
          <h2>{userData.height}cm</h2>
          <p>Height</p>
        </div>

        <div className="glass stat-card">
          <h2>{calories}</h2>
          <p>Calories</p>
        </div>

        <div className="glass stat-card">
          <h2>{protein}g</h2>
          <p>Protein</p>
        </div>

      </div>

      {/* WORKOUT */}
      <div
        className="glass"
        style={{
          padding:"25px",
          marginTop:"20px"
        }}
      >

        <h2 className="red">
          Weekly Workout
        </h2>

        <div
          style={{
            marginTop:"20px",
            display:"grid",
            gap:"15px"
          }}
        >

          <div className="workout-card">
            Monday → Chest + Triceps
          </div>

          <div className="workout-card">
            Tuesday → Back + Biceps
          </div>

          <div className="workout-card">
            Wednesday → Legs
          </div>

          <div className="workout-card">
            Thursday → Shoulders
          </div>

          <div className="workout-card">
            Friday → Arms
          </div>

        </div>

        <button
          className="btn"
          style={{
            width:"100%",
            marginTop:"20px"
          }}
          onClick={completeWorkout}
        >
          Complete Workout (+10 XP)
        </button>

      </div>

      {/* AI */}
      <div
        className="glass"
        style={{
          padding:"25px",
          marginTop:"20px",
          marginBottom:"100px"
        }}
      >

        <h2 className="red">
          AI Recommendation 🤖
        </h2>

        <p
          style={{
            marginTop:"15px",
            color:"#bbb",
            lineHeight:"1.7"
          }}
        >

          {
            userData.goal === "Muscle Gain"
            ? "Increase protein intake and focus on progressive overload."
            : "Stay in calorie deficit and increase cardio."
          }

        </p>

      </div>

      {/* NAVBAR */}
      <div className="bottom-nav">

        <button
          className="nav-item active"
          onClick={() =>
            navigate("/dashboard")
          }
        >
          <Home size={22}/>
          <span>Home</span>
        </button>

        <button
          className="nav-item"
          onClick={() =>
            navigate("/workout")
          }
        >
          <Dumbbell size={22}/>
          <span>Workout</span>
        </button>

        <button
          className="nav-item"
          onClick={() =>
            navigate("/diet")
          }
        >
          <Salad size={22}/>
          <span>Diet</span>
        </button>

        <button
          className="nav-item"
          onClick={() =>
            navigate("/rank")
          }
        >
          <Trophy size={22}/>
          <span>Ranks</span>
        </button>

        <button
          className="nav-item"
          onClick={() =>
            navigate("/profile")
          }
        >
          <User size={22}/>
          <span>Profile</span>
        </button>

      </div>

      <FloatingAI />

    </div>

  );

}

export default Dashboard;