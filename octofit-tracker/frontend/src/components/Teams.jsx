import { useEffect, useState } from 'react';

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadTeams = async () => {
      try {
        setLoading(true);
        // Mock teams data
        setTeams([
          { id: 1, name: 'Morning Runners', members: 5, totalActivities: 42 },
          { id: 2, name: 'Cycling Club', members: 8, totalActivities: 67 },
          { id: 3, name: 'Fitness Warriors', members: 3, totalActivities: 28 },
          { id: 4, name: 'Weekend Warriors', members: 6, totalActivities: 45 },
        ]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadTeams();
  }, []);

  if (loading) {
    return (
      <div className="container mt-5">
        <h1>Teams</h1>
        <div className="alert alert-info">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <h1>Teams</h1>
        <div className="alert alert-danger">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h1>Teams</h1>
      {teams.length === 0 ? (
        <div className="alert alert-warning">No teams found</div>
      ) : (
        <div className="row">
          {teams.map((team) => (
            <div key={team.id} className="col-md-6 mb-4">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">{team.name}</h5>
                  <p className="card-text">
                    <strong>Members:</strong> {team.members}
                  </p>
                  <p className="card-text">
                    <strong>Total Activities:</strong> {team.totalActivities}
                  </p>
                  <button className="btn btn-primary btn-sm">View Details</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
