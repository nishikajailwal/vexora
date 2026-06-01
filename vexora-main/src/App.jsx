import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import AICoach from "./pages/AICoach";

import Home from "./pages/Home";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Workout from "./pages/Workout";
import Diet from "./pages/Diet";
import Rank from "./pages/Rank";
import Profile from "./pages/Profile";

function App(){

  return (

    <Routes>

      <Route path="/ai" element={<AICoach />} />

      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/admin" element={<Admin />}/>

      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/workout" element={<Workout />} />

      <Route path="/diet" element={<Diet />} />

      <Route path="/rank" element={<Rank />} />

      <Route path="/profile" element={<Profile />} />

    </Routes>

  );

}

export default App;