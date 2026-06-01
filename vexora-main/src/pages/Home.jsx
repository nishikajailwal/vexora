import {
  Dumbbell,
  Trophy,
  Salad,
  Flame
} from "lucide-react";

import {
  useNavigate
} from "react-router-dom";

function Home(){

  const navigate = useNavigate();

  return (

    <div className="home-page">

      {/* NAVBAR */}
      <nav className="home-nav">

        <h1 className="logo">
          VEXORA
        </h1>

        <div className="nav-links">

          <button
            className="nav-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

          <button
            className="hero-btn"
            onClick={() => navigate("/register")}
          >
            Register
          </button>

        </div>

      </nav>

      {/* HERO */}
      <section className="hero-section">

        <div className="hero-glow"></div>

        <h1 className="hero-title">

          Train Smarter.
          <br/>
          Rank Higher. 🔥

        </h1>

        <p className="hero-text">

          AI powered fitness platform with
          smart workouts, diet planning,
          gamification and live rankings.

        </p>

        <div className="hero-buttons">

          <button
            className="hero-btn"
            onClick={() => navigate("/register")}
          >
            Get Started
          </button>

          <button
            className="hero-outline-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

        </div>

      </section>

      {/* FEATURES */}
      <section className="features-section">

        <div className="feature-card glass">

          <Dumbbell
            size={38}
            color="red"
          />

          <h2>
            AI Workouts
          </h2>

          <p>
            Personalized training plans
            based on goals and experience.
          </p>

        </div>

        <div className="feature-card glass">

          <Salad
            size={38}
            color="red"
          />

          <h2>
            AI Diet Planner
          </h2>

          <p>
            Smart nutrition recommendations
            with calories and macros.
          </p>

        </div>

        <div className="feature-card glass">

          <Flame
            size={38}
            color="red"
          />

          <h2>
            XP & Tiers
          </h2>

          <p>
            Level up your fitness journey
            with gamification.
          </p>

        </div>

        <div className="feature-card glass">

          <Trophy
            size={38}
            color="red"
          />

          <h2>
            Leaderboards
          </h2>

          <p>
            Compete with other users
            and climb global rankings.
          </p>

        </div>

      </section>

      {/* TIER SHOWCASE */}
      <section className="tiers-section">

        <h1 className="section-title">
          Rank Progression 🏆
        </h1>

        <div className="tiers-grid">

          <div className="tier-card bronze">
            Bronze
          </div>

          <div className="tier-card silver">
            Silver
          </div>

          <div className="tier-card gold">
            Gold
          </div>

          <div className="tier-card diamond">
            Diamond
          </div>

          <div className="tier-card platinum">
            Platinum
          </div>

        </div>

      </section>

      {/* PREVIEW */}
      <section className="preview-section">

        <div className="glass preview-card">

          <h1>
            Premium Fitness Dashboard
          </h1>

          <p>
            Track XP, workouts, diet,
            streaks and rankings
            in one futuristic dashboard.
          </p>

          <button
            className="hero-btn"
            onClick={() => navigate("/register")}
          >
            Start Your Journey
          </button>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="footer">

        <p>
          © 2026 Vexora Fitness
        </p>

      </footer>

    </div>

  );

}

export default Home;