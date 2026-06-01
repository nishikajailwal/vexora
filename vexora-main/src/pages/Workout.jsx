import {
  Dumbbell,
  Home,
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

function Workout(){

  const navigate = useNavigate();

  const [userData,setUserData] = useState(null);

  const [openDay,setOpenDay] = useState(null);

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
        <h1>Loading...</h1>
      </div>
    );

  }

  // GENERATE WORKOUT
  function generateWorkout(){

    // MUSCLE GAIN
    if(userData.goal === "Muscle Gain"){

      // BEGINNER
      if(userData.experience === "Beginner"){

        return [

          {
            day:"Monday",
            focus:"Chest + Triceps",
            exercises:[
              "Bench Press — 4x10",
              "Pushups — 3x15",
              "Tricep Pushdown — 3x12"
            ]
          },

          {
            day:"Wednesday",
            focus:"Back + Biceps",
            exercises:[
              "Pull Ups — 4x8",
              "Barbell Rows — 3x10",
              "Bicep Curls — 3x12"
            ]
          },

          {
            day:"Friday",
            focus:"Legs",
            exercises:[
              "Squats — 4x10",
              "Leg Press — 3x12",
              "Calf Raises — 3x20"
            ]
          }

        ];

      }

      // INTERMEDIATE
      if(userData.experience === "Intermediate"){

        return [

          {
            day:"Monday",
            focus:"Chest",
            exercises:[
              "Bench Press — 4x8",
              "Incline DB Press — 4x10",
              "Cable Fly — 3x15"
            ]
          },

          {
            day:"Tuesday",
            focus:"Back",
            exercises:[
              "Deadlift — 4x6",
              "Lat Pulldown — 4x10",
              "Rows — 3x12"
            ]
          },

          {
            day:"Wednesday",
            focus:"Shoulders",
            exercises:[
              "Shoulder Press — 4x10",
              "Lateral Raise — 3x15",
              "Rear Delt Fly — 3x15"
            ]
          },

          {
            day:"Thursday",
            focus:"Arms",
            exercises:[
              "Barbell Curl — 4x10",
              "Hammer Curl — 3x12",
              "Tricep Dips — 3x15"
            ]
          },

          {
            day:"Friday",
            focus:"Legs",
            exercises:[
              "Squats — 4x8",
              "Leg Curl — 3x12",
              "Lunges — 3x12"
            ]
          }

        ];

      }

    }

    // FAT LOSS
    return [

      {
        day:"Monday",
        focus:"HIIT Cardio",
        exercises:[
          "Burpees — 4x15",
          "Mountain Climbers — 4x20",
          "Jump Rope — 15 min"
        ]
      },

      {
        day:"Wednesday",
        focus:"Full Body",
        exercises:[
          "Pushups — 4x15",
          "Squats — 4x20",
          "Plank — 60 sec"
        ]
      },

      {
        day:"Friday",
        focus:"Core + Cardio",
        exercises:[
          "Russian Twist — 4x20",
          "Running — 20 min",
          "Bicycle Crunch — 4x20"
        ]
      }

    ];

  }

  const workoutPlan =
    generateWorkout();

  return (

    <div className="container fade">

      {/* TOP */}
      <div
        className="glass"
        style={{
          padding:"30px",
          marginBottom:"20px",
          textAlign:"center"
        }}
      >

        <h1 className="title">
          AI Workout Plan 🏋️
        </h1>

        <p
          style={{
            color:"#aaa",
            marginTop:"10px"
          }}
        >
          Personalized according to your goals
        </p>

      </div>

      {/* WORKOUT ACCORDIONS */}
      <div
        style={{
          display:"grid",
          gap:"20px",
          marginBottom:"100px"
        }}
      >

        {
          workoutPlan.map((day,index) => (

            <div
              key={index}
              className="glass"
              style={{
                padding:"22px"
              }}
            >

              {/* HEADER */}
              <div
                onClick={() =>

                  setOpenDay(
                    openDay === index
                    ? null
                    : index
                  )

                }

                style={{
                  cursor:"pointer",
                  display:"flex",
                  justifyContent:"space-between",
                  alignItems:"center"
                }}
              >

                <div>

                  <h2 className="red">
                    {day.day}
                  </h2>

                  <p
                    style={{
                      color:"#bbb",
                      marginTop:"5px"
                    }}
                  >
                    {day.focus}
                  </p>

                </div>

                <h2>
                  {
                    openDay === index
                    ? "−"
                    : "+"
                  }
                </h2>

              </div>

              {/* CONTENT */}
              {
                openDay === index && (

                  <div
                    style={{
                      marginTop:"20px",
                      display:"grid",
                      gap:"12px"
                    }}
                  >

                    {
                      day.exercises.map(
                        (exercise,i) => (

                          <div
                            key={i}
                            className="workout-card"
                          >
                            {exercise}
                          </div>

                        )
                      )
                    }

                  </div>

                )
              }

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
          className="nav-item active"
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
          className="nav-item"
          onClick={() => navigate("/profile")}
        >
          <User size={22}/>
          <span>Profile</span>
        </button>

      </div>

    </div>

  );

}

export default Workout;