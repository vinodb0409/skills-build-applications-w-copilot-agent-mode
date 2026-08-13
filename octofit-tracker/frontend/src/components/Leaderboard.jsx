import { useEffect, useState } from 'react';

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadLeaderboard = async () => {
      try {
        setLoading(true);
        // Mock leaderboard data
        setLeaderboard([
          { rank: 1, name: 'Alice Chen', score: 2450, activities: 24 },
          { rank: 2, name: 'Bob Smith', score: 1980, activities: 18 },
          { rank: 3, name: 'Carol Johnson', score: 1650, activities: 15 },
          { rank: 4, name: 'Diana Prince', score: 1420, activities: 12 },
          { rank: 5, name: 'Edward Norton', score: 980, activities: 8 },
        ]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadLeaderboard();
  }, []);

  if (loading) {
    return (
      <div className="container mt-5">
        <h1>Leaderboard</h1>
        <div className="alert alert-info">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <h1>Leaderboard</h1>
        <div className="alert alert-danger">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h1>🏆 Leaderboard</h1>
      {leaderboard.length === 0 ? (
        <div className="alert alert-warning">No leaderboard data</div>
      ) : (
        <div className="row">
          <div className="col-md-8">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Name</th>
                  <th>Score</th>
                  <th>Activities</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((entry) => (
                  <tr key={entry.rank}>
                    <td>
                      <span className="badge bg-warning text-dark">{entry.rank}</span>
                    </td>
                    <td>{entry.name}</td>
                    <td>
                      <strong>{entry.score}</strong>
                    </td>
                    <td>{entry.activities}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
