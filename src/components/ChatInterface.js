import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Card, 
  Input, 
  Button, 
  Space, 
  Typography, 
  Tag, 
  Spin, 
  Alert,
  Avatar,
  List,
  Badge
} from 'antd';
import { 
  SendOutlined, 
  RobotOutlined, 
  UserOutlined, 
  ClockCircleOutlined,
  CheckCircleOutlined,
  MessageOutlined
} from '@ant-design/icons';
import { useStore } from '../store/useStore';
import ProgressBar from './ProgressBar';

const { TextArea } = Input;
const { Text, Title } = Typography;

const ChatInterface = ({ candidate, onInterviewComplete }) => {
  const { addChatMessage, updateCandidate } = useStore();
  
  console.log('ChatInterface rendered with candidate:', candidate);
  const [message, setMessage] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [allQuestions, setAllQuestions] = useState(null);
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(false);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);
  const timerRef = useRef(null);

  // Question difficulty levels and their timers
  const QUESTION_CONFIG = {
    easy: { count: 2, timeLimit: 20 }, // 20 seconds
    medium: { count: 2, timeLimit: 60 }, // 1 minute  
    hard: { count: 2, timeLimit: 120 } // 2 minutes
  };

  const TOTAL_QUESTIONS = 6;

  const handleTimeUp = async () => {
    if (isAnswerSubmitted) return;
    
    setIsAnswerSubmitted(true);
    clearInterval(timerRef.current);
    
    // Auto-submit empty answer when time runs out
    await submitAnswer('');
    
    // Move to next question after a short delay
    setTimeout(() => {
      setQuestionsAnswered(prev => prev + 1);
      // Trigger next question by updating candidate status
      updateCandidate(candidate.id, { 
        status: 'in-progress',
        currentQuestionIndex: questionsAnswered + 1
      });
    }, 2000);
  };

  // Fetch all questions when interview starts
  useEffect(() => {
    console.log('ChatInterface useEffect triggered:', {
      candidate: candidate,
      status: candidate?.status,
      allQuestions: allQuestions,
      condition: candidate && candidate.status === 'in-progress' && !allQuestions
    });
    
    if (candidate && candidate.status === 'in-progress' && !allQuestions) {
      const fetchAllQuestions = async () => {
        setIsLoadingQuestions(true);
        try {
          console.log('Fetching all questions from /generate_questions endpoint');
          const response = await fetch('http://127.0.0.1:8000/generate_questions', {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
          });
          
          if (!response.ok) {
            throw new Error('Failed to get questions from backend');
          }
          
          const result = await response.json();
          console.log('All questions fetched successfully:', result);
          
          // Store all questions and start with the first one
          setAllQuestions(result.questions);
          
          // Add welcome message
          setTimeout(() => {
            addChatMessage(candidate.id, {
              type: 'ai',
              content: "👋 Hello! I'm your AI interviewer. I've prepared some questions based on your resume. Let's begin!",
              timestamp: new Date().toISOString()
            });
          }, 500);
          
          // Start first question after a short delay
          setTimeout(() => {
            showNextQuestion(0, result.questions);
          }, 2000);
          
        } catch (error) {
          console.error('Error fetching questions:', error);
          setIsLoadingQuestions(false);
          // Fallback to local questions
          const fallbackQuestions = [
            { question: "What is React and why would you use it?", difficulty: "easy" },
            { question: "Explain the difference between JavaScript and Node.js.", difficulty: "easy" },
            { question: "How would you handle state management in a large React application?", difficulty: "medium" },
            { question: "Describe the difference between SQL and NoSQL databases.", difficulty: "medium" },
            { question: "Design a scalable architecture for a real-time chat application.", difficulty: "hard" },
            { question: "Explain how you would optimize a slow-performing React component.", difficulty: "hard" }
          ];
          setAllQuestions(fallbackQuestions);
          setTimeout(() => {
            showNextQuestion(0, fallbackQuestions);
          }, 1000);
        }
      };
      
      fetchAllQuestions();
    }
  }, [candidate, allQuestions, addChatMessage, showNextQuestion]);

  // Handle question progression
  useEffect(() => {
    if (allQuestions && questionsAnswered > 0 && questionsAnswered < TOTAL_QUESTIONS) {
      // Show next question after a delay
      setTimeout(() => {
        showNextQuestion(questionsAnswered, allQuestions);
      }, 2000);
    } else if (questionsAnswered >= TOTAL_QUESTIONS) {
      completeInterview();
    }
  }, [questionsAnswered, allQuestions, completeInterview, showNextQuestion]);

  const showNextQuestion = (questionIndex, questions) => {
    if (questionIndex >= TOTAL_QUESTIONS) {
      completeInterview();
      return;
    }

    // Get the question directly from the array by index
    const question = questions[questionIndex];
    
    console.log('Showing question:', {
      questionIndex,
      question: question
    });
    
    setCurrentQuestion({
      text: question.question,
      index: questionIndex,
      difficulty: question.difficulty,
      timeLimit: QUESTION_CONFIG[question.difficulty].timeLimit,
      sessionId: candidate.id,
      questionNumber: questionIndex + 1
    });
    
    setTimeLeft(QUESTION_CONFIG[question.difficulty].timeLimit);
    setIsAnswerSubmitted(false);
    
    // Start timer
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    // Add AI question to chat with typing effect
    setTimeout(() => {
      addChatMessage(candidate.id, {
        type: 'ai',
        content: question.question,
        timestamp: new Date().toISOString()
      });
    }, 1000);
  };


  useEffect(() => {
    scrollToBottom();
  }, [candidate?.chatHistory]);

  useEffect(() => {
    if (inputRef.current && currentQuestion) {
      inputRef.current.focus();
    }
  }, [currentQuestion]);

  useEffect(() => {
    // Cleanup timer on unmount
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };




  const submitAnswer = async (answer) => {
    try {
      const response = await fetch('http://127.0.0.1:8000/submit_answer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          session_id: candidate.id, // Use candidate.id as session_id
          question_number: currentQuestion?.questionNumber,
          answer: answer,
          time_spent: currentQuestion?.timeLimit - timeLeft
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit answer');
      }

      const result = await response.json();
      
      // Add user answer to chat
      addChatMessage(candidate.id, {
        type: 'user',
        content: answer || '(No answer provided - time ran out)',
        timestamp: new Date().toISOString()
      });

      return result;
    } catch (error) {
      console.error('Error submitting answer:', error);
      // Still add the answer to chat even if API fails
      addChatMessage(candidate.id, {
        type: 'user',
        content: answer || '(No answer provided - time ran out)',
        timestamp: new Date().toISOString()
      });
    }
  };

  const completeInterview = async () => {
    clearInterval(timerRef.current);
    
    // Get final score and summary from backend
    try {
      const response = await fetch('http://127.0.0.1:8000/get_interview_results', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          candidate_id: candidate.id,
          session_id: candidate.id // Use candidate.id as session_id
        }),
      });

      if (response.ok) {
        const result = await response.json();
        
        updateCandidate(candidate.id, {
          score: result.score,
          summary: result.summary,
          status: 'completed',
          completedAt: new Date().toISOString()
        });

        addChatMessage(candidate.id, {
          type: 'system',
          content: `🎉 Interview completed! Your score: ${result.score}/100`,
          timestamp: new Date().toISOString()
        });

        onInterviewComplete(result.score, result.summary);
      } else {
        // Fallback to local calculation if API fails
        const score = 75; // Default score
        const summary = "Interview completed successfully.";
        
        updateCandidate(candidate.id, {
          score,
          summary,
          status: 'completed',
          completedAt: new Date().toISOString()
        });

        onInterviewComplete(score, summary);
      }
    } catch (error) {
      console.error('Error getting final results:', error);
      // Fallback
      const score = 75;
      const summary = "Interview completed successfully.";
      onInterviewComplete(score, summary);
    }
  };

  const handleSendMessage = async () => {
    if (!message.trim() || isAnswerSubmitted) return;

    setIsAnswerSubmitted(true);
    clearInterval(timerRef.current);
    
    await submitAnswer(message.trim());
    setMessage('');
    
    // Move to next question after a short delay
    setTimeout(() => {
      setQuestionsAnswered(prev => prev + 1);
      // Trigger next question by updating candidate status
      updateCandidate(candidate.id, { 
        status: 'in-progress',
        currentQuestionIndex: questionsAnswered + 1
      });
    }, 2000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimerColor = () => {
    if (timeLeft <= 10) return '#ef4444'; // Red
    if (timeLeft <= 30) return '#f59e0b'; // Yellow
    return '#10b981'; // Green
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return '#10b981'; // Green
      case 'medium': return '#f59e0b'; // Yellow
      case 'hard': return '#ef4444'; // Red
      default: return '#6b7280'; // Gray
    }
  };

  return (
    <motion.div 
      className="chat-interface"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Progress Bar */}
      <ProgressBar 
        currentQuestion={currentQuestion ? currentQuestion.index + 1 : 1} 
        totalQuestions={TOTAL_QUESTIONS} 
      />
      
      {/* Loading State */}
      {isLoadingQuestions && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card style={{ 
            textAlign: 'center', 
            padding: '60px 40px',
            marginBottom: '24px',
            background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
            border: '2px solid #e2e8f0',
            borderRadius: '20px',
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
          }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Spin size="large" style={{ color: '#6366f1' }} />
            </motion.div>
            <div style={{ marginTop: '24px' }}>
              <Title level={3} style={{ 
                color: '#6366f1', 
                margin: '20px 0 12px 0',
                fontWeight: '700'
              }}>
                <RobotOutlined style={{ marginRight: '8px' }} />
                AI is preparing your questions...
              </Title>
              <Text style={{ 
                fontSize: '16px',
                color: '#64748b',
                fontWeight: '500'
              }}>
                Analyzing your resume and generating personalized interview questions
              </Text>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Question Header with Timer */}
      {currentQuestion && !isLoadingQuestions && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card 
            style={{ 
              marginBottom: '24px',
              background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
              border: '2px solid #e2e8f0',
              borderRadius: '16px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
            bodyStyle={{ padding: '20px 24px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Space>
                <Text strong style={{ fontSize: '16px', color: '#1e293b' }}>
                  Question {currentQuestion.index + 1} of {TOTAL_QUESTIONS}
                </Text>
                <Tag 
                  color={getDifficultyColor(currentQuestion.difficulty)}
                  style={{ 
                    fontWeight: '600',
                    borderRadius: '12px',
                    padding: '4px 12px'
                  }}
                >
                  {currentQuestion.difficulty.toUpperCase()}
                </Tag>
              </Space>
              <motion.div
                animate={{ 
                  scale: [1, 1.05, 1],
                }}
                transition={{ 
                  duration: 1,
                  repeat: Infinity,
                  repeatDelay: 2
                }}
              >
                <Badge 
                  count={
                    <Space style={{ color: 'white' }}>
                      <ClockCircleOutlined style={{ fontSize: '16px' }} />
                      <Text strong style={{ 
                        color: 'white',
                        fontSize: '16px',
                        fontWeight: '700'
                      }}>
                        {formatTimer(timeLeft)}
                      </Text>
                    </Space>
                  }
                  style={{ 
                    backgroundColor: getTimerColor(),
                    borderRadius: '20px',
                    padding: '8px 16px',
                    boxShadow: `0 4px 8px ${getTimerColor()}40`
                  }}
                />
              </motion.div>
            </div>
          </Card>
        </motion.div>
      )}

      <Card 
        title={
          <Space>
            <MessageOutlined style={{ color: '#6366f1' }} />
            <span style={{ fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>
              Interview Chat
            </span>
          </Space>
        }
        style={{ 
          marginBottom: '24px', 
          height: '450px',
          background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
          border: '2px solid #e2e8f0',
          borderRadius: '20px',
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
        }}
        headStyle={{
          background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
          borderRadius: '18px 18px 0 0',
          borderBottom: '2px solid #e2e8f0',
          padding: '16px 24px'
        }}
        bodyStyle={{ 
          height: '370px', 
          overflow: 'auto', 
          padding: '24px',
          background: 'rgba(255, 255, 255, 0.5)'
        }}
      >
        <AnimatePresence>
          {candidate?.chatHistory?.map((msg, index) => (
            <motion.div
              key={msg.id || index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              style={{ marginBottom: '20px' }}
            >
              <List.Item style={{ border: 'none', padding: '0' }}>
                <List.Item.Meta
                  avatar={
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Avatar 
                        icon={msg.type === 'ai' ? <RobotOutlined /> : <UserOutlined />}
                        style={{ 
                          backgroundColor: msg.type === 'ai' ? '#6366f1' : '#10b981',
                          border: `3px solid ${msg.type === 'ai' ? '#6366f1' : '#10b981'}20`,
                          boxShadow: `0 4px 8px ${msg.type === 'ai' ? '#6366f1' : '#10b981'}40`,
                          width: '48px',
                          height: '48px'
                        }}
                      />
                    </motion.div>
                  }
                  title={
                    <Space>
                      <Text strong style={{ 
                        color: msg.type === 'ai' ? '#6366f1' : '#10b981',
                        fontSize: '16px',
                        fontWeight: '700'
                      }}>
                        {msg.type === 'ai' ? 'AI Interviewer' : 'You'}
                      </Text>
                      <Text style={{ 
                        fontSize: '12px',
                        color: '#64748b',
                        fontWeight: '500'
                      }}>
                        {formatTime(msg.timestamp)}
                      </Text>
                    </Space>
                  }
                  description={
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      style={{ 
                        background: msg.type === 'ai' ? 
                          'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)' : 
                          'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
                        padding: '16px 20px',
                        borderRadius: '16px',
                        border: `2px solid ${msg.type === 'ai' ? '#6366f1' : '#10b981'}20`,
                        marginTop: '12px',
                        boxShadow: `0 4px 6px ${msg.type === 'ai' ? '#6366f1' : '#10b981'}20`
                      }}
                    >
                      <Text style={{ 
                        fontSize: '15px',
                        lineHeight: '1.6',
                        color: '#1e293b',
                        fontWeight: '500'
                      }}>
                        {msg.content}
                      </Text>
                    </motion.div>
                  }
                />
              </List.Item>
            </motion.div>
          ))}
        </AnimatePresence>

        <div ref={chatEndRef} />
      </Card>

      <Card style={{
        background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
        border: '2px solid #e2e8f0',
        borderRadius: '20px',
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
      }}
      bodyStyle={{ padding: '24px' }}>
        <Space.Compact style={{ width: '100%' }}>
          <TextArea
            ref={inputRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={
              isAnswerSubmitted 
                ? "Answer submitted! Moving to next question..." 
                : "Type your answer here..."
            }
            rows={4}
            disabled={isAnswerSubmitted}
            style={{ 
              resize: 'none',
              borderRadius: '12px',
              border: '2px solid #e2e8f0',
              background: isAnswerSubmitted ? '#f1f5f9' : '#ffffff',
              fontSize: '15px',
              lineHeight: '1.6'
            }}
          />
          <Button
            type="primary"
            icon={<SendOutlined />}
            onClick={handleSendMessage}
            disabled={!message.trim() || isAnswerSubmitted}
            style={{ 
              height: 'auto',
              borderRadius: '0 12px 12px 0',
              background: isAnswerSubmitted ? '#d1d5db' : 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              border: 'none',
              boxShadow: isAnswerSubmitted ? 'none' : '0 4px 8px rgba(99, 102, 241, 0.3)',
              fontWeight: '600',
              fontSize: '16px'
            }}
          >
            {isAnswerSubmitted ? "Submitted" : "Send"}
          </Button>
        </Space.Compact>
        
        {isAnswerSubmitted && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ marginTop: '16px' }}
          >
            <Alert
              message={
                <span style={{ fontSize: '16px', fontWeight: '600' }}>
                  ✅ Answer submitted! Moving to next question...
                </span>
              }
              type="success"
              icon={<CheckCircleOutlined />}
              showIcon
              style={{
                background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
                border: '1px solid #10b981',
                borderRadius: '12px',
                boxShadow: '0 4px 6px -1px rgba(16, 185, 129, 0.1)'
              }}
            />
          </motion.div>
        )}
      </Card>

    </motion.div>
  );
};

export default ChatInterface;
