import {
  useEffect,
  useState
} from "react";

import toast from "react-hot-toast";

function Admin(){

  const [users,setUsers] =
    useState([]);

  const [search,setSearch] =
    useState("");

  // LOAD USERS
  useEffect(() => {

    // MOCK USERS
    const mockUsers = [

      {
        name:"Krish",
        email:"krish@gmail.com",
        xp:1250,
        streak:18
      },

      {
        name:"Aryan",
        email:"aryan@gmail.com",
        xp:980,
        streak:12
      },

      {
        name:"Rohan",
        email:"rohan@gmail.com",
        xp:720,
        streak:9
      },

      {
        name:"Priyansh",
        email:"priyansh@gmail.com",
        xp:540,
        streak:6
      }

    ];

    // SAVE MOCK USERS IF EMPTY
    const existingUsers =
      JSON.parse(
        localStorage.getItem(
          "allUsers"
        )
      );

    if(
      !existingUsers ||
      existingUsers.length === 0
    ){

      localStorage.setItem(
        "allUsers",
        JSON.stringify(mockUsers)
      );

    }

    // LOAD USERS
    const allUsers =
      JSON.parse(
        localStorage.getItem(
          "allUsers"
        )
      ) || [];

    // SORT BY XP
    allUsers.sort(
      (a,b) =>
      (b.xp || 0) - (a.xp || 0)
    );

    setUsers(allUsers);

  }, []);

  // DELETE USER
  function deleteUser(email){

    const updatedUsers =
      users.filter(
        user =>
        user.email !== email
      );

    localStorage.setItem(
      "allUsers",
      JSON.stringify(updatedUsers)
    );

    setUsers(updatedUsers);

    toast.success(
      "User Deleted 🚨"
    );

  }

  // FILTER USERS
  const filteredUsers =
    users.filter(user =>

      user.name
      ?.toLowerCase()
      .includes(
        search.toLowerCase()
      )

      ||

      user.email
      ?.toLowerCase()
      .includes(
        search.toLowerCase()
      )

    );

  // STATS
  const totalXP =
    users.reduce(
      (acc,user) =>
      acc + (user.xp || 0),
      0
    );

  const totalStreak =
    users.reduce(
      (acc,user) =>
      acc + (user.streak || 0),
      0
    );

  return (

    <div className="container fade">

      {/* HERO */}
      <div
        className="glass"
        style={{
          padding:"30px",
          marginBottom:"25px"
        }}
      >

        <h1 className="title">
          Admin Dashboard 👑
        </h1>

        <p
          style={{
            color:"#aaa",
            marginTop:"10px"
          }}
        >
          Analytics & User Management
        </p>

      </div>

      {/* STATS */}
      <div className="stats-grid">

        <div className="glass stat-card">
          <h2>{users.length}</h2>
          <p>Total Users</p>
        </div>

        <div className="glass stat-card">
          <h2>{totalXP}</h2>
          <p>Total XP</p>
        </div>

        <div className="glass stat-card">
          <h2>{totalStreak}</h2>
          <p>Total Streak</p>
        </div>

        <div className="glass stat-card">
          <h2>
            {users[0]?.name || "None"}
          </h2>
          <p>Top User</p>
        </div>

      </div>

      {/* SEARCH */}
      <div
        className="glass"
        style={{
          padding:"20px",
          marginTop:"25px",
          marginBottom:"25px"
        }}
      >

        <input
          className="input"
          placeholder="Search user..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>

      {/* TOP USERS */}
      <div
        className="glass"
        style={{
          padding:"25px",
          marginBottom:"25px"
        }}
      >

        <h2 className="red">
          Top Performers 🏆
        </h2>

        <div
          style={{
            marginTop:"20px",
            display:"grid",
            gap:"15px"
          }}
        >

          {
            users
            .slice(0,3)
            .map((user,index) => (

              <div
                key={index}
                className="workout-card"
              >

                <h3>
                  #{index + 1}
                  {" "}
                  {user.name}
                </h3>

                <p>
                  XP:
                  {" "}
                  {user.xp || 0}
                </p>

              </div>

            ))
          }

        </div>

      </div>

      {/* ALL USERS */}
      <div
        className="glass"
        style={{
          padding:"25px",
          marginBottom:"100px"
        }}
      >

        <h2 className="red">
          All Users
        </h2>

        <div
          style={{
            marginTop:"20px",
            display:"grid",
            gap:"15px"
          }}
        >

          {
            filteredUsers.map((user,index) => (

              <div
                key={index}
                className="workout-card"
              >

                <div
                  style={{
                    display:"flex",
                    justifyContent:
                    "space-between",
                    alignItems:"center"
                  }}
                >

                  <div>

                    <h3>
                      {user.name}
                    </h3>

                    <p>
                      {user.email}
                    </p>

                    <p>
                      XP:
                      {" "}
                      {user.xp || 0}
                    </p>

                    <p>
                      Streak:
                      {" "}
                      {user.streak || 0}
                    </p>

                  </div>

                  <button
                    className="hero-btn"
                    onClick={() =>
                      deleteUser(user.email)
                    }
                  >
                    Delete
                  </button>

                </div>

                {/* XP BAR */}
                <div
                  style={{
                    width:"100%",
                    height:"10px",
                    background:
                    "rgba(255,255,255,0.1)",
                    borderRadius:"20px",
                    marginTop:"15px",
                    overflow:"hidden"
                  }}
                >

                  <div
                    style={{
                      width:
                      `${(user.xp || 0) % 100}%`,
                      height:"100%",
                      background:"red"
                    }}
                  />

                </div>

              </div>

            ))
          }

        </div>

      </div>

    </div>

  );

}

export default Admin;