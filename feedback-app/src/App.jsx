import { useFeedback } from './useFeedback';
import FeedbackForm from './feedbackform';
import FeedbackList from './feedbacklist';
import './App.css';

function App() {
  const { 
    feedback, 
    loading, 
    submitting, 
    error, 
    successMsg, 
    submitFeedback 
  } = useFeedback();

  return (
    <div className="app-container">
      <header>
        <h1>Feedback Dashboard</h1>
      </header>
      
      {error && <div className="error-banner">{error}</div>}

      <main className="content-grid">
        <FeedbackForm 
          onSubmit={submitFeedback} 
          submitting={submitting} 
          successMsg={successMsg} 
        />
        
        <FeedbackList 
          feedback={feedback} 
          loading={loading} 
        />
      </main>
    </div>
  );
}

export default App;