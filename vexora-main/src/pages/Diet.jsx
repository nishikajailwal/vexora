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

function Diet(){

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
    Number(userData.weight) || 70;

  const calories =
    userData.goal === "Muscle Gain"
      ? weight * 40
      : weight * 28;

  const protein =
    weight * 2;

  const carbs =
    Math.floor(weight * 4);

  const fats =
    Math.floor(weight * 0.8);

  // GENERATE DIET
  function generateDiet(){

    // VEGETARIAN
    if(userData.diet === "Vegetarian"){

      return [

        {
          meal:"Breakfast 🍳",
          foods:[
            "Oats + Banana",
            "Peanut Butter Toast",
            "Milk"
          ]
        },

        {
          meal:"Lunch 🍛",
          foods:[
            "Paneer",
            "Rice",
            "Dal",
            "Salad"
          ]
        },

        {
          meal:"Dinner 🥗",
          foods:[
            "Chapati",
            "Soybean",
            "Vegetables"
          ]
        },

        {
          meal:"Snacks 🥤",
          foods:[
            "Protein Shake",
            "Dry Fruits"
          ]
        }

      ];

    }

    // NON VEG
    return [

      {
        meal:"Breakfast 🍳",
        foods:[
          "Eggs",
          "Oats",
          "Banana Shake"
        ]
      },

      {
        meal:"Lunch 🍛",
        foods:[
          "Chicken Breast",
          "Rice",
          "Vegetables"
        ]
      },

      {
        meal:"Dinner 🥗",
        foods:[
          "Fish/Chicken",
          "Sweet Potato",
          "Salad"
        ]
      },

      {
        meal:"Snacks 🥤",
        foods:[
          "Protein Shake",
          "Peanut Butter"
        ]
      }

    ];

  }

  const dietPlan =
    generateDiet();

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
          AI Diet Planner 🥗
        </h1>

        <p
          style={{
            color:"#aaa",
            marginTop:"10px"
          }}
        >
          Personalized nutrition according to your body
        </p>

      </div>

      {/* MACROS */}
      <div className="stats-grid">

        <div className="glass stat-card">
          <h2>{Math.floor(calories)}</h2>
          <p>Calories</p>
        </div>

        <div className="glass stat-card">
          <h2>{Math.floor(protein)}g</h2>
          <p>Protein</p>
        </div>

        <div className="glass stat-card">
          <h2>{carbs}g</h2>
          <p>Carbs</p>
        </div>

        <div className="glass stat-card">
          <h2>{fats}g</h2>
          <p>Fats</p>
        </div>

      </div>

      {/* MEALS */}
      <div
        style={{
          display:"grid",
          gap:"20px",
          marginTop:"25px"
        }}
      >

        {
          dietPlan.map((meal,index) => (

            <div
              key={index}
              className="glass"
              style={{
                padding:"25px"
              }}
            >

              <h2 className="red">
                {meal.meal}
              </h2>

              <div
                style={{
                  marginTop:"18px",
                  display:"grid",
                  gap:"12px"
                }}
              >

                {
                  meal.foods.map(
                    (food,i) => (

                      <div
                        key={i}
                        className="workout-card"
                      >
                        {food}
                      </div>

                    )
                  )
                }

              </div>

            </div>

          ))
        }

      </div>

      {/* AI TIP */}
      <div
        className="glass"
        style={{
          padding:"25px",
          marginTop:"25px",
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
            lineHeight:"1.8"
          }}
        >

          {
            userData.goal === "Muscle Gain"
            ? "Increase post-workout protein intake and stay in calorie surplus for muscle growth."
            : "Maintain calorie deficit and increase water intake for better fat loss."
          }

        </p>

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
          className="nav-item active"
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
<FloatingAI />
    </div>

  );

}

export default Diet;