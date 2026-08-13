import { Routes, Route, Link } from 'react-router-dom';
import { apiBaseUrl } from './api.js';
import Users from './components/Users.jsx';
import Activities from './components/Activities.jsx';
import Teams from './components/Teams.jsx';
import Leaderboard from './components/Leaderboard.jsx';
import Workouts from './components/Workouts.jsx';
import './App.css';

function App() {
  return (
    <div className="app">
      {/* Navigation Bar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold" to="/">
            🐙 Octofit Tracker
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/users">
                  Users
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/activities">
                  Activities
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/teams">
                  Teams
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/leaderboard">
                  Leaderboard
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/workouts">
                  Workouts
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/workouts" element={<Workouts />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-dark text-light mt-5 py-4 text-center">
        <div className="container">
          <p className="mb-1">
            <strong>Octofit Tracker</strong> - Multi-tier Application
          </p>
          <p className="mb-2 small text-muted">
            API Base URL: <code>{apiBaseUrl}</code>
          </p>
          <p className="mb-0 small">
            React 19 + Vite + Bootstrap | Backend: Node.js Express | Database: MongoDB
          </p>
        </div>
      </footer>
    </div>
  );
}

function Home() {
  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-lg-8 mx-auto">
          <div className="jumbotron bg-light p-5 rounded">
            <h1 className="display-4">Welcome to Octofit Tracker 🏋️</h1>
            <p className="lead mt-4">
              Track your fitness activities, join teams, compete on the leaderboard, and get personalized workout suggestions.
            </p>
            <hr className="my-4" />
            <div className="row mt-5">
              <div className="col-md-4 mb-3">
                <div className="card">
                  <div className="card-body">
                    <h5 className="card-title">👥 Users</h5>
                    <p className="card-text">View and manage user profiles</p>
                    <Link to="/users" className="btn btn-primary btn-sm">
                      View Users
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="card">
                  <div className="card-body">
                    <h5 className="card-title">⚡ Activities</h5>
                    <p className="card-text">Log and track your fitness activities</p>
                    <Link to="/activities" className="btn btn-primary btn-sm">
                      View Activities
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="card">
                  <div className="card-body">
                    <h5 className="card-title">🏆 Leaderboard</h5>
                    <p className="card-text">Compete and see top performers</p>
                    <Link to="/leaderboard" className="btn btn-primary btn-sm">
                      View Leaderboard
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="row mt-3">
              <div className="col-md-4 mb-3">
                <div className="card">
                  <div className="card-body">
                    <h5 className="card-title">👫 Teams</h5>
                    <p className="card-text">Join teams and collaborate</p>
                    <Link to="/teams" className="btn btn-primary btn-sm">
                      View Teams
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="card">
                  <div className="card-body">
                    <h5 className="card-title">💪 Workouts</h5>
                    <p className="card-text">Get personalized workout suggestions</p>
                    <Link to="/workouts" className="btn btn-primary btn-sm">
                      View Workouts
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="card">
                  <div className="card-body">
                    <h5 className="card-title">🔧 API</h5>
                    <p className="card-text">Backend API documentation</p>
                    <a href="/api/health" className="btn btn-primary btn-sm">
                      Health Check
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
