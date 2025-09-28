import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ExtractAllQuestions = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchExtractedQuestions = async () => {
    setLoading(true);
    setError(null);

    try {
      const folder = 'question-papers'; // Replace with your Cloudinary folder
      const response = await axios.get(`http://localhost:8000/api/extract-questions/?folder=${folder}`);
      
      if (response.data && Array.isArray(response.data.questions)) {
        setQuestions(response.data.questions);
      } else {
        setError('Invalid data received from server.');
        setQuestions([]);
      }
    } catch (err) {
      console.error('Error fetching questions:', err);
      setError('Failed to fetch questions.');
      setQuestions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExtractedQuestions();
  }, []);

  // Function to check if a question belongs to Part A or Part B
  const getPartClass = (question) => {
    if (question.toLowerCase().includes('part a')) {
      return 'partA';
    }
    if (question.toLowerCase().includes('part b')) {
      return 'partB';
    }
    return ''; // No part
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📄 Extracted Questions</h2>

      {loading && <p style={styles.loading}>⏳ Loading questions...</p>}
      {error && <p style={styles.error}>{error}</p>}

      {!loading && !error && questions.length === 0 && (
        <p style={styles.noData}>No questions available.</p>
      )}

      {!loading && !error && questions.length > 0 && (
        <ul style={styles.list}>
          {questions.map((question, index) => {
            const partClass = getPartClass(question);
            return (
              <li
                key={index}
                style={{
                  ...styles.questionItem,
                  ...(partClass === 'partA' ? styles.partA : partClass === 'partB' ? styles.partB : {}),
                }}
              >
                {index + 1}. {question}
              </li>
            );
          })}
        </ul>
      )}

      <button
        style={styles.button}
        onClick={fetchExtractedQuestions}
        disabled={loading}
      >
        {loading ? 'Extracting...' : '🔄 Extract Questions Again'}
      </button>
    </div>
  );
};

// Simple inline styles (can be replaced with Tailwind or CSS module)
const styles = {
  container: {
    padding: '20px',
    maxWidth: '800px',
    margin: 'auto',
    fontFamily: 'Arial, sans-serif',
  },
  title: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '20px',
  },
  loading: {
    color: '#007bff',
    fontStyle: 'italic',
  },
  error: {
    color: 'red',
    fontWeight: 'bold',
  },
  noData: {
    color: '#777',
    fontStyle: 'italic',
  },
  list: {
    paddingLeft: '20px',
    marginBottom: '20px',
  },
  questionItem: {
    marginBottom: '10px',
    lineHeight: '1.6',
  },
  partA: {
    backgroundColor: '#f2f8ff', // Light blue background
    fontWeight: 'bold',
  },
  partB: {
    backgroundColor: '#f7f7f7', // Light grey background
    fontWeight: 'bold',
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#2e86de',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
};

export default ExtractAllQuestions;
