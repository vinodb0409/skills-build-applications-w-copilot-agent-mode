import { useEffect, useState } from 'react';
import { fetchApi, getItems } from '../api.js';

export default function Activities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadActivities = async () => {
      try {
        setLoading(true);
        const data = await fetchApi('/api/activities');
        const items = getItems(data);
        setActivities(items);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadActivities();
  }, []);

  if (loading) {
    return (
      <div className="container mt-5">
        <h1>Activities</h1>
        <div className="alert alert-info">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <h1>Activities</h1>
        <div className="alert alert-danger">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h1>Activities</h1>
      {activities.length === 0 ? (
        <div className="alert alert-warning">No activities found</div>
      ) : (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>User ID</th>
              <th>Type</th>
              <th>Distance (km)</th>
              <th>Duration (min)</th>
              <th>Date</th>
              <th>Calories</th>
            </tr>
          </thead>
          <tbody>
            {activities.map((activity) => (
              <tr key={activity.id}>
                <td>{activity.id}</td>
                <td>{activity.userId}</td>
                <td>
                  <span className="badge bg-primary">{activity.type}</span>
                </td>
                <td>{activity.distance}</td>
                <td>{activity.duration}</td>
                <td>{activity.date}</td>
                <td>{activity.calories}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
