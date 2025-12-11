import { useState } from 'react';

export default function FeedbackForm({ onSubmit, submitting, successMsg }) {
  // Controlled State
  const [form, setForm] = useState({
    name: '',
    email: '',
    rating: 5,
    comments: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: name === 'rating' ? Number(value) : value
    }));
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
    <div className="card form-card">
      <h2>Submit Feedback</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input 
            name="name" 
            value={form.name} 
            onChange={handleChange} 
            required 
           
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            name="email" 
            value={form.email} 
            onChange={handleChange} 
            required 
            
          />
        </div>

        <div className="form-group">
          <label>Rating</label>
          <select name="rating" value={form.rating} onChange={handleChange}>
            {[1, 2, 3, 4, 5].map(num => (
              <option key={num} value={num}>{num} Stars</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Comments</label>
          <textarea 
            name="comments" 
            value={form.comments} 
            onChange={handleChange} 
            rows="3"
          />
        </div>

        <button type="submit" disabled={submitting} className="submit-btn">
          {submitting ? 'Sending...' : 'Submit Review'}
        </button>

        {successMsg && <p className="success-text">{successMsg}</p>}
      </form>
    </div>
  );
}