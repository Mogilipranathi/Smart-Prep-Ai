import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import {
  Button,
  Form,
  Card,
  Spinner,
  ProgressBar,
  ListGroup,
  Accordion,
  Badge,
  Tabs,
  Tab
} from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import '../styles/answer.css';

// ===================== API CONFIGURATION =====================
const MISTRAL_API_KEY = 'jt5ZhGpx7WyG5OuD0EAjDQ1AQ0PQC5Nj';
const MISTRAL_API_URL = 'https://api.mistral.ai/v1/chat/completions';

// ===================== SUBJECTS DATA =====================
const SUBJECTS = [
  { name: "DATA ANALYTICS" },
  { name: "DATA MINING" },
  { name: "NATURAL LANGUAGE PROCESSING" },
  { name: "AUTOMATA THEORY AND COMPILER DESIGN" },
  { name: "REMOTE SENSING & GIS" }
];

// Navigation button style
const navButtonStyle = {
  padding: '8px 16px',
  borderRadius: '4px',
  border: 'none',
  backgroundColor: '#1976d2',
  color: 'white',
  cursor: 'pointer',
  fontSize: '0.9rem'
};

const GenerateAnswer = () => {
  const navigate = useNavigate();
  const [question, setQuestion] = useState('');
  const [context, setContext] = useState('');
  const [answer, setAnswer] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [questionsBySubject, setQuestionsBySubject] = useState({});
  const [isExtracting, setIsExtracting] = useState(false);
  const [activeTab, setActiveTab] = useState('high');
  const [answerVariations, setAnswerVariations] = useState({
    simple: null,
    normal: null,
    high: null
  });

  const extractQuestions = async () => {
    if (!selectedSubject) {
      toast.warning('Please select a subject first');
      return;
    }

    setIsExtracting(true);
    try {
      const response = await axios.get(
        'http://localhost:8000/api/extract-questions',
        {
          params: {
            folder: 'question-papers',
            subject: selectedSubject
          }
        }
      );

      setQuestionsBySubject(prev => ({
        ...prev,
        [selectedSubject]: response.data.questions || []
      }));

      toast.success(`Found ${response.data.questions.length} questions for ${selectedSubject}!`);
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to extract questions');
    } finally {
      setIsExtracting(false);
    }
  };

  const generateAnswerVariations = async (baseAnswer) => {
    try {
      const simpleResponse = await axios.post(
        MISTRAL_API_URL,
        {
          model: "mistral-tiny",
          messages: [
            {
              role: "system",
              content: `Simplify this ${selectedSubject} answer for a beginner. Use bullet points, simple language, and highlight key concepts in bold.`
            },
            {
              role: "user",
              content: `Simplify this technical answer:\n\n${baseAnswer}`
            }
          ],
          temperature: 0.3,
          max_tokens: 1000
        },
        {
          headers: {
            'Authorization': `Bearer ${MISTRAL_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const normalResponse = await axios.post(
        MISTRAL_API_URL,
        {
          model: "mistral-tiny",
          messages: [
            {
              role: "system",
              content: `Create a balanced ${selectedSubject} answer with clear points, some technical terms, and examples. Format with bullet points and highlight important terms.`
            },
            {
              role: "user",
              content: `Create a balanced technical answer:\n\n${baseAnswer}`
            }
          ],
          temperature: 0.3,
          max_tokens: 1500
        },
        {
          headers: {
            'Authorization': `Bearer ${MISTRAL_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );

      setAnswerVariations({
        simple: simpleResponse.data.choices[0].message.content,
        normal: normalResponse.data.choices[0].message.content,
        high: baseAnswer
      });
    } catch (error) {
      console.error("Error generating answer variations:", error);
      setAnswerVariations({
        simple: baseAnswer,
        normal: baseAnswer,
        high: baseAnswer
      });
    }
  };

  const generateAnswer = async (q) => {
    if (!q && !question) {
      toast.warning('Please enter or select a question');
      return;
    }

    setIsLoading(true);
    try {
      const subjectIcon = '📘'; // you can map icons per subject if needed

      const prompt = `As a ${selectedSubject} expert ${subjectIcon}, answer this question with technical depth:\n\n` +
        `**Question:** ${q || question}\n` +
        (context ? `**Context:** ${context}\n` : '') +
        `Provide a comprehensive answer with examples if applicable. Format with clear sections, bullet points for key ideas, and highlight important terms in bold.`;

      const response = await axios.post(
        MISTRAL_API_URL,
        {
          model: "mistral-tiny",
          messages: [
            {
              role: "system",
              content: `You are a ${selectedSubject} professor. Provide detailed, accurate technical answers with examples when possible. Use clear formatting with bullet points and bold important terms.`
            },
            {
              role: "user",
              content: prompt
            }
          ],
          temperature: 0.3,
          max_tokens: 2000,
          top_p: 0.9
        },
        {
          headers: {
            'Authorization': `Bearer ${MISTRAL_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const generatedAnswer = response.data.choices[0].message.content;

      setAnswer({
        question: q || question,
        answer: generatedAnswer,
        confidence: 0.92,
        subject: selectedSubject,
        icon: subjectIcon
      });

      await generateAnswerVariations(generatedAnswer);

      toast.success(`${subjectIcon} ${selectedSubject} answer generated!`);
    } catch (error) {
      toast.error(error.response?.data?.error?.message || 'Failed to generate answer');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    generateAnswer();
  };

  const renderAnswerContent = () => {
    const content = answerVariations[activeTab] || answer?.answer;
    if (!content) return null;

    const processedContent = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    return processedContent.split('\n').map((paragraph, index) => {
      if (paragraph.startsWith('- ') || paragraph.startsWith('* ')) {
        return (
          <li key={index} className="mb-1" dangerouslySetInnerHTML={{ __html: paragraph.substring(2) }} />
        );
      }
      return (
        <p key={index} className="mb-2" dangerouslySetInnerHTML={{ __html: paragraph }} />
      );
    });
  };

  return (
    <div className="container mt-4">
      {/* Added navigation header */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
       
        <nav style={{ display: "flex", gap: "12px" }}>
          <button onClick={() => navigate("/")} style={navButtonStyle}>Home</button>
          <button onClick={() => navigate("/upload")} style={{ ...navButtonStyle, backgroundColor: "#1565c0" }}>📄 Upload</button>
          <button onClick={() => navigate("/view")} style={{ ...navButtonStyle, backgroundColor: "#1565c0" }}>📄 View </button>
        </nav>
      </div>

      <Card>
        <Card.Header as="h5" className="border-bottom border-primary">
          Technical Question Processing System
        </Card.Header>
        <Card.Body>
          {/* Subject Selection */}
          <div className="mb-4">
            <h5 className="border-bottom pb-2">1. Select Technical Subject</h5>
            <Form.Group className="mb-3">
              <Form.Select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                disabled={isExtracting}
              >
                <option value="">Select a technical subject</option>
                {SUBJECTS.map((subject, index) => (
                  <option key={index} value={subject.name}>{subject.name}</option>
                ))}
              </Form.Select>
            </Form.Group>
            <Button
              variant="primary"
              onClick={extractQuestions}
              disabled={isExtracting || !selectedSubject}
            >
              {isExtracting ? (
                <>
                  <Spinner as="span" size="sm" animation="border" />
                  <span className="ms-2">Loading Questions...</span>
                </>
              ) : (
                `Get ${selectedSubject} Questions`
              )}
            </Button>
          </div>

          {/* Question Selection */}
          {Object.keys(questionsBySubject).length > 0 && (
            <div className="mb-4">
              <h5 className="border-bottom pb-2">2. Select Technical Question</h5>
              <Accordion>
                {Object.entries(questionsBySubject).map(([subject, questions], idx) => (
                  <Accordion.Item key={idx} eventKey={idx.toString()}>
                    <Accordion.Header>
                      <Badge bg="info" className="me-2">📘</Badge>
                      <strong>{subject}</strong> ({questions.length} questions)
                    </Accordion.Header>
                    <Accordion.Body>
                      <ListGroup>
                        {questions.map((q, index) => (
                          <ListGroup.Item
                            key={`${subject}-${index}`}
                            action
                            onClick={() => {
                              setQuestion(q);
                              setSelectedSubject(subject);
                              generateAnswer(q);
                            }}
                          >
                            {q}
                          </ListGroup.Item>
                        ))}
                      </ListGroup>
                    </Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>
            </div>
          )}

          {/* Context Input */}
          <Form.Group className="mb-3">
            <Form.Label><strong>3. (Optional) Add Extra Context</strong></Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Enter any context or keywords..."
              value={context}
              onChange={(e) => setContext(e.target.value)}
            />
          </Form.Group>

          {/* Manual Question Input */}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label><strong>4. Or Enter Custom Question</strong></Form.Label>
              <Form.Control
                type="text"
                placeholder="Type your question here..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
            </Form.Group>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Spinner as="span" animation="border" size="sm" /> Generating...
                </>
              ) : 'Generate Answer'}
            </Button>
          </Form>

          {/* Answer Display */}
          {answer && (
            <div className="mt-5">
              <h5 className="border-bottom pb-2">Answer Output</h5>
              <Tabs
                activeKey={activeTab}
                onSelect={(k) => setActiveTab(k)}
                className="mb-3"
              >
                <Tab eventKey="simple" title="🖋️ Simple" />
                <Tab eventKey="normal" title="🖋️ Normal" />
                <Tab eventKey="high" title="🖋️Hard" />
              </Tabs>
              <div className="answer-box">{renderAnswerContent()}</div>
              <ProgressBar
                now={answer.confidence * 100}
                label={`Confidence: ${(answer.confidence * 100).toFixed(1)}%`}
                variant="success"
                className="mt-3"
              />
            </div>
          )}
        </Card.Body>
      </Card>
    </div>
  );
};

export default GenerateAnswer;