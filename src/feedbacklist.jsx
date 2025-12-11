import { useMemo, useState } from 'react';

export default function FeedbackList({ feedback, loading }) {
  const [sort, setSort] = useState('recent'); // recent | rating-desc | rating-asc | oldest

  // Compute sorted feedback based on selected sort option
  const sortedFeedback = useMemo(() => {
    if (!feedback || !feedback.length) return [];
    const arr = [...feedback];
    const getTime = (item) => {
      if (item.createdAt) return new Date(item.createdAt).getTime();
      // fallback to id numeric value if createdAt missing
      return typeof item.id === 'number' ? item.id : 0;
    };

    switch (sort) {
      case 'rating-desc':
        return arr.sort((a, b) => b.rating - a.rating);
      case 'rating-asc':
        return arr.sort((a, b) => a.rating - b.rating);
      case 'oldest':
        return arr.sort((a, b) => getTime(a) - getTime(b));
      case 'recent':
      default:
        return arr.sort((a, b) => getTime(b) - getTime(a));
    }
  }, [feedback, sort]);

  // Requirement: Use useMemo for stats (derived from the sorted list)
  const stats = useMemo(() => {
    if (!sortedFeedback.length) return { avg: 0, count: 0 };

    const total = sortedFeedback.reduce((sum, item) => sum + item.rating, 0);
    const avg = (total / sortedFeedback.length).toFixed(1);

    return { avg, count: sortedFeedback.length };
  }, [sortedFeedback]);

  if (loading) return <div className="loading">Loading feedback...</div>;

  return (
    <div className="card list-card">
      <div className="stats-header">
        <h2>Past Feedback</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div className="stats-badges">
            <span className="badge">{stats.count} Reviews</span>
            <span className="badge star">★ {stats.avg} Avg</span>
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <small>Sort:</small>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="recent">Most Recent</option>
              <option value="oldest">Oldest</option>
              <option value="rating-desc">Rating (High → Low)</option>
              <option value="rating-asc">Rating (Low → High)</option>
            </select>
          </label>
        </div>
      </div>

      {sortedFeedback.length === 0 ? (
        <p>No feedback yet. Be the first!</p>
      ) : (
        <ul className="feedback-list">
          {sortedFeedback.map((item) => (
            <li key={item.id} className="feedback-item">
              <div className="item-header">
                <strong>{item.name}</strong>
                <span className="rating-tag">★ {item.rating}</span>
              </div>
              <small>{item.email}</small>
              <p className="comment-text">"{item.comments}"</p>
              {item.createdAt && (
                <div className="item-meta">
                  <small className="muted">{new Date(item.createdAt).toLocaleString()}</small>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}