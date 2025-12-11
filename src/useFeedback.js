// src/useFeedback.js
import { useState, useEffect, useCallback } from 'react';

// !!! IMPORTANT: This must use curly braces { mockApi }
import { mockApi } from './api'; 

export const useFeedback = () => {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  const fetchFeedback = useCallback(async () => {
    try {
      const data = await mockApi.get();
      setFeedback(data);
    } catch (err) {
      setError("Failed to load feedback.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFeedback();
  }, [fetchFeedback]);

  const submitFeedback = async (formData) => {
    setSubmitting(true);
    setError(null);
    setSuccessMsg('');
    try {
      await mockApi.post(formData);
      await fetchFeedback();
      setSuccessMsg('Feedback submitted successfully!');
      setTimeout(() => setSuccessMsg(''), 3000);
      return true;
    } catch (err) {
      setError("Failed to submit feedback.");
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  return { feedback, loading, submitting, error, successMsg, submitFeedback };
};