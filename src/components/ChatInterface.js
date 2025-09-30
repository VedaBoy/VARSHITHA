import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Input, 
  Button, 
  Space, 
  Typography, 
  Tag, 
  Form,
  Alert
} from 'antd';
import { SendOutlined } from '@ant-design/icons';
import { useStore } from '../store/useStore';

const { TextArea } = Input;
const { Text, Title } = Typography;

const INTERVIEW_QUESTIONS = [
  { 
    id: 1,
    question: "What are React Hooks? Explain useState and useEffect with examples.",
    difficulty: "easy"
  },
  { 
    id: 2,
    question: "Explain the event loop in Node.js and how it handles asynchronous operations.",
    difficulty: "medium"
  },
  { 
    id: 3,
    question: "Describe the Virtual DOM in React and its benefits. How does React's diffing algorithm work?",
    difficulty: "medium"
  },
  { 
    id: 4,
    question: "What is middleware in Express.js? How would you create custom middleware?",
    difficulty: "easy"
  },
  { 
    id: 5,
    question: "Explain Redux architecture and its core principles (Actions, Reducers, Store).",
    difficulty: "hard"
  },
  { 
    id: 6,
    question: "Describe Node.js streams and their types. How would you handle large files using streams?",
    difficulty: "hard"
  }
];

const ChatInterface = ({ candidate, onInterviewComplete }) => {
  const { addChatMessage, updateCandidate } = useStore();
  const [form] = Form.useForm();
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (candidate && candidate.status === 'in-progress') {
      addChatMessage(candidate.id, {
        type: 'ai',
        content: "Welcome to the technical interview! Please answer all questions thoroughly.",
        timestamp: new Date().toISOString()
      });
    }
  }, [candidate, addChatMessage]);

  const handleSubmit = async (values) => {
    setIsSubmitting(true);
    try {
      if (!candidate?.id) return;

      // Record all answers
      Object.entries(values).forEach(([questionId, answer]) => {
        addChatMessage(candidate.id, {
          type: 'user',
          content: answer,
          timestamp: new Date().toISOString(),
          metadata: { questionId }
        });
      });

      // Mark interview as completed
      updateCandidate(candidate.id, { 
        status: 'completed',
        completedAt: new Date().toISOString()
      });

      addChatMessage(candidate.id, {
        type: 'ai',
        content: "Thank you for completing the interview! Your responses have been recorded.",
        timestamp: new Date().toISOString()
      });

      if (onInterviewComplete) {
        onInterviewComplete();
      }
    } catch (error) {
      console.error('Error submitting interview:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Send welcome message when interview starts
  useEffect(() => {
    if (candidate && candidate.status === 'in-progress') {
      addChatMessage(candidate.id, {
        type: 'ai',
        content: "Welcome to the technical interview! Please take your time to answer all questions thoroughly.",
        timestamp: new Date().toISOString()
      });
    }
  }, [candidate, addChatMessage]);

  return (
    <Card style={{ maxWidth: 1200, margin: '0 auto', padding: '20px' }}>
      <Title level={2} style={{ textAlign: 'center', marginBottom: '24px' }}>
        Technical Interview Questions
      </Title>
      
      <Alert
        message="Instructions"
        description="Please answer all questions thoroughly. Take your time to provide detailed explanations and examples where possible."
        type="info"
        showIcon
        style={{ marginBottom: '24px' }}
      />

      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
      >
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          {INTERVIEW_QUESTIONS.map((q) => (
            <Card 
              key={q.id}
              title={
                <Space>
                  <Text strong>Question {q.id}</Text>
                  <Tag 
                    color={
                      q.difficulty === 'easy' ? 'success' :
                      q.difficulty === 'medium' ? 'warning' :
                      'error'
                    }
                  >
                    {q.difficulty.toUpperCase()}
                  </Tag>
                </Space>
              }
            >
              <Form.Item
                name={q.id.toString()}
                label={q.question}
                rules={[
                  { 
                    required: true,
                    message: 'Please provide an answer for this question'
                  },
                  {
                    min: 50,
                    message: 'Please provide a more detailed answer (minimum 50 characters)'
                  }
                ]}
              >
                <TextArea
                  placeholder="Type your answer here..."
                  autoSize={{ minRows: 4, maxRows: 8 }}
                  style={{ marginBottom: '10px' }}
                />
              </Form.Item>
            </Card>
          ))}
        </Space>

        <Form.Item style={{ marginTop: '24px', textAlign: 'center' }}>
          <Button 
            type="primary"
            htmlType="submit"
            icon={<SendOutlined />}
            size="large"
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            Submit All Answers
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default ChatInterface;
