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

import {
  useNavigate
} from "react-router-dom";

import Loader from "../components/Loader";
import FloatingAI from "../components/FloatingAI";

function Rank(){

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

  // MOCK PLAYERS
const leaderboard =
  JSON.parse(
    localStorage.getItem("allUsers")
  ) || [];



  // SORT
  leaderboard.sort((a,b) => b.xp - a.xp);

  return (

    <div className="container fade">

      {/* TOP */}
      <div
        className="glass"
        style={{
          padding:"30px",
          marginBottom:"25px",
          textAlign:"center"
        }}
      >

        <h1 className="title">
          Global Rankings 🏆
        </h1>

        <p
          style={{
            color:"#aaa",
            marginTop:"10px"
          }}
        >
          Compete with top fitness warriors
        </p>

      </div>

      {/* PODIUM */}
      <div className="podium-grid">

        {/* 2ND */}
        <div
          className="glass podium-card silver"
        >

          <h2>🥈</h2>

          <h3>
            {leaderboard[1]?.name}
          </h3>

          <p>
            {leaderboard[1]?.xp} XP
          </p>

        </div>

        {/* 1ST */}
        <div
          className="glass podium-card gold"
        >

          <h1>👑</h1>

          <h2>
            {leaderboard[0]?.name}
          </h2>

          <p>
            {leaderboard[0]?.xp} XP
          </p>

        </div>

        {/* 3RD */}
        <div
          className="glass podium-card bronze"
        >

          <h2>🥉</h2>

          <h3>
            {leaderboard[2]?.name}
          </h3>

          <p>
            {leaderboard[2]?.xp} XP
          </p>

        </div>

      </div>

      {/* LEADERBOARD */}
      <div
        style={{
          marginTop:"30px",
          display:"grid",
          gap:"15px",
          marginBottom:"100px"
        }}
      >

        {
          leaderboard.map((player,index) => (

            <div
              key={index}

              className={
                player.current
                ? "glass leaderboard-card current-user"
                : "glass leaderboard-card"
              }
            >

              {/* LEFT */}
              <div
                style={{
                  display:"flex",
                  alignItems:"center",
                  gap:"15px"
                }}
              >

                <h2 className="red">
                  #{index + 1}
                </h2>

                <div>

                  <h3>
                    {player.name}
                  </h3>

                  <p
                    style={{
                      color:"#aaa",
                      marginTop:"5px"
                    }}
                  >
                    {player.tier}
                  </p>

                </div>

              </div>

              {/* RIGHT */}
              <div
                style={{
                  textAlign:"right"
                }}
              >

                <h3>
                  {player.xp} XP
                </h3>

                <p
                  style={{
                    color:"#ff4d4d",
                    marginTop:"5px"
                  }}
                >
                  🔥 {player.streak}
                </p>

              </div>

            </div>

          ))
        }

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
          className="nav-item active"
          onClick={() => navigate("/rank")}
        >
          <Trophy size={22}/>
          <span>Ranks</span>
        </button>

        <button
          className="nav-item"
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

export default Rank;