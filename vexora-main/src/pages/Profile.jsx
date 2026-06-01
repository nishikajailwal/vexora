import {
  Home,
  Dumbbell,
  Salad,
  Trophy,
  User,
  LogOut,
  Flame
} from "lucide-react";

import {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import Loader from "../components/Loader";

import FloatingAI from "../components/FloatingAI";

function Profile(){

  const navigate = useNavigate();

  const [userData,setUserData] = useState(null);

  // LOAD USER
  useEffect(() => {

    const data =
      localStorage.getItem("userData");

    if(data){

      setUserData(JSON.parse(data));

    }

  }, []);

  // LOADING
  if(userData === null){

    return (
      <div className="container flex center">
        <Loader />
      </div>
    );

  }

  // CALCULATIONS
  const weight =
    Number(userData.weight);

  const height =
    Number(userData.height) / 100;

  const bmi =
    (weight / (height * height))
    .toFixed(1);

  const calories =
    userData.goal === "Muscle Gain"
      ? weight * 40
      : weight * 28;

  const protein =
    weight * 2;

  // LOGOUT
  function logout(){

    localStorage.removeItem("userData");

    navigate("/login");

  }

  return (

    <div className="container fade">

      {/* PROFILE HERO */}
      <div
        className="glass"
        style={{
          padding:"35px",
          textAlign:"center",
          marginBottom:"25px"
        }}
      >

        {/* AVATAR */}
        <div className="profile-avatar">

          {
            userData.name
            ?.charAt(0)
            ?.toUpperCase()
          }

        </div>

        <h1 className="title">
          {userData.name}
        </h1>

        <p
          style={{
            color:"#aaa",
            marginTop:"10px"
          }}
        >
          {userData.tier || "Bronze III"} 🏆
        </p>

      </div>

      {/* STATS */}
      <div className="stats-grid">

        <div className="glass stat-card">
          <h2>{userData.xp || 0}</h2>
          <p>XP</p>
        </div>

        <div className="glass stat-card">
          <h2>{userData.streak || 0}</h2>
          <p>Streak</p>
        </div>

        <div className="glass stat-card">
          <h2>{bmi}</h2>
          <p>BMI</p>
        </div>

        <div className="glass stat-card">
          <h2>{Math.floor(calories)}</h2>
          <p>Calories</p>
        </div>

      </div>

      {/* BODY INFO */}
      <div
        className="glass"
        style={{
          padding:"25px",
          marginTop:"25px"
        }}
      >

        <h2 className="red">
          Body Information
        </h2>

        <div className="profile-grid">

          <div className="profile-item">
            <span>Age</span>
            <h3>{userData.age}</h3>
          </div>

          <div className="profile-item">
            <span>Gender</span>
            <h3>{userData.gender}</h3>
          </div>

          <div className="profile-item">
            <span>Height</span>
            <h3>{userData.height} cm</h3>
          </div>

          <div className="profile-item">
            <span>Weight</span>
            <h3>{userData.weight} kg</h3>
          </div>

        </div>

      </div>

      {/* FITNESS INFO */}
      <div
        className="glass"
        style={{
          padding:"25px",
          marginTop:"25px"
        }}
      >

        <h2 className="red">
          Fitness Information
        </h2>

        <div className="profile-grid">

          <div className="profile-item">
            <span>Goal</span>
            <h3>{userData.goal}</h3>
          </div>

          <div className="profile-item">
            <span>Diet</span>
            <h3>{userData.diet}</h3>
          </div>

          <div className="profile-item">
            <span>Experience</span>
            <h3>{userData.experience}</h3>
          </div>

          <div className="profile-item">
            <span>Protein</span>
            <h3>{protein}g</h3>
          </div>

        </div>

      </div>

      {/* ACTIONS */}
      <div
        style={{
          display:"grid",
          gap:"15px",
          marginTop:"25px",
          marginBottom:"100px"
        }}
      >

        <button className="btn">
          Edit Profile
        </button>

        <button
          className="btn logout-btn"
          onClick={logout}
        >
          <LogOut size={20}/>
          Logout
        </button>

      </div>

      {/* NAVBAR */}
      <div className="bottom-nav">

        <button
          className="nav-item"
          onClick={() => navigate("/dashboard")}
        >
          <Home size={22}/>
          <span>Home</span>
        </button>

        <button
          className="nav-item"
          onClick={() => navigate("/workout")}
        >
          <Dumbbell size={22}/>
          <span>Workout</span>
        </button>

        <button
          className="nav-item"
          onClick={() => navigate("/diet")}
        >
          <Salad size={22}/>
          <span>Diet</span>
        </button>

        <button
          className="nav-item"
          onClick={() => navigate("/rank")}
        >
          <Trophy size={22}/>
          <span>Ranks</span>
        </button>

        <button
          className="nav-item active"
          onClick={() => navigate("/profile")}
        >
          <User size={22}/>
          <span>Profile</span>
        </button>

      </div>
<FloatingAI />
    </div>

  );

}

export default Profile;