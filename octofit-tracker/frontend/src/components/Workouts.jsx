import { useEffect, useState } from 'react';

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadWorkouts = async () => {
      try {
        setLoading(true);
        // Mock workouts data
        setWorkouts([
          {
            id: 1,
            name: 'Morning Run',
            type: 'running',
            duration: 30,
            difficulty: 'easy',
            description: 'Easy paced 5K run',
          },
          {
            id: 2,
            name: 'HIIT Session',
            type: 'cardio',
            duration: 20,
            difficulty: 'hard',
            description: 'High intensity interval training',
          },
          {
            id: 3,
            name: 'Cycling Tour',
            type: 'cycling',
            duration: 60,
            difficulty: 'medium',
            description: 'Moderate pace 20km bike ride',
          },
          {
            id: 4,
            name: 'Swimming Basics',
            type: 'swimming',
            duration: 45,
            difficulty: 'easy',
            description: 'Beginner swimming lessons',
          },
        ]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadWorkouts();
  }, []);

  if (loading) {
    return (
      <div className="container mt-5">
        <h1>Workouts</h1>
        <div className="alert alert-info">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <h1>Workouts</h1>
        <div className="alert alert-danger">Error: {error}</div>
      </div>
    );
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy':
        return 'success';
      case 'medium':
        return 'warning';
      case 'hard':
        return 'danger';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="container mt-5">
      <h1>Suggested Workouts</h1>
      {workouts.length === 0 ? (
        <div className="alert alert-warning">No workouts available</div>
      ) : (
        <div className="row">
          {workouts.map((workout) => (
            <div key={workout.id} className="col-md-6 mb-4">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">{workout.name}</h5>
                  <p className="card-text">{workout.description}</p>
                  <div className="mb-2">
                    <span className="badge bg-info">{workout.type}</span>
                    <span className={`badge bg-${getDifficultyColor(workout.difficulty)} ms-2`}>
                      {workout.difficulty}
                    </span>
                  </div>
                  <p className="card-text">
                    <small className="text-muted">Duration: {workout.duration} minutes</small>
                  </p>
                  <button className="btn btn-primary btn-sm">Start Workout</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
