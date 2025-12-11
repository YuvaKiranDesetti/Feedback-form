
import { useState } from 'react';

export default function FeedbackForm({ onSubmit, submitting, successMsg }) {
  // Controlled State
  const [form, setForm] = useState({
    name: '',
    email: '',
    rating: 5,
    comments: ''
  });
  const [focused, setFocused] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: name === 'rating' ? Number(value) : value
    }));
  };

  const handleFocus = (e) => {
    setFocused(f => ({ ...f, [e.target.name]: true }));
  };
  const handleBlur = (e) => {
    setFocused(f => ({ ...f, [e.target.name]: false }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isSuccess = await onSubmit(form);
    // Clear form if successful
    if (isSuccess) {
      setForm({ name: '', email: '', rating: 5, comments: '' });
    }
  };

  return (
    <div className="card form-card" style={{ maxWidth: 420, margin: '40px auto', boxShadow: '0 4px 24px rgba(0,0,0,0.10)' }}>
      <h2 style={{ textAlign: 'center', marginBottom: 18, color: '#4f46e5', letterSpacing: 1 }}>Feedback Form</h2>
      <form onSubmit={handleSubmit} autoComplete="off">
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            required
            style={{
              borderColor: focused.name ? '#4f46e5' : '#ddd',
              boxShadow: focused.name ? '0 0 0 2px #c7d2fe' : undefined,
              transition: 'border 0.2s, box-shadow 0.2s'
            }}
            placeholder="Your name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            required
            style={{
              borderColor: focused.email ? '#4f46e5' : '#ddd',
              boxShadow: focused.email ? '0 0 0 2px #c7d2fe' : undefined,
              transition: 'border 0.2s, box-shadow 0.2s'
            }}
            placeholder="you@example.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="rating">Rating</label>
          <select
            id="rating"
            name="rating"
            value={form.rating}
            onChange={handleChange}
            style={{
              borderColor: focused.rating ? '#4f46e5' : '#ddd',
              boxShadow: focused.rating ? '0 0 0 2px #c7d2fe' : undefined,
              transition: 'border 0.2s, box-shadow 0.2s'
            }}
            onFocus={handleFocus}
            onBlur={handleBlur}
          >
            {[1, 2, 3, 4, 5].map(num => (
              <option key={num} value={num}>{'★'.repeat(num)}{num < 5 ? ' ' : ''}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="comments">Comments</label>
          <textarea
            id="comments"
            name="comments"
            value={form.comments}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            rows="3"
            style={{
              borderColor: focused.comments ? '#4f46e5' : '#ddd',
              boxShadow: focused.comments ? '0 0 0 2px #c7d2fe' : undefined,
              transition: 'border 0.2s, box-shadow 0.2s'
            }}
            placeholder="Your feedback..."
          />
        </div>

        <button type="submit" disabled={submitting} className="submit-btn" style={{ boxShadow: '0 2px 8px #4f46e533' }}>
          {submitting ? 'Sending...' : 'Submit Feedback'}
        </button>

        {successMsg && <p className="success-text">{successMsg}</p>}
      </form>
    </div>
  );
}