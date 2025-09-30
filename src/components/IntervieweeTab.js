import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, Typography, Space, Alert, Button, Result } from 'antd';
import { 
  UploadOutlined, 
  UserOutlined, 
  FileTextOutlined, 
  CheckCircleOutlined,
  RocketOutlined
} from '@ant-design/icons';
import { useStore } from '../store/useStore';
import ResumeUploader from './ResumeUploader';
import ResumeDataDisplay from './ResumeDataDisplay';
import InterviewRules from './InterviewRules';
import ChatInterface from './ChatInterface';
import InterviewProgress from './InterviewProgress';

const { Title, Text } = Typography;

const IntervieweeTab = () => {
  const { currentCandidate, updateCandidate, addChatMessage } = useStore();
  const [currentStep, setCurrentStep] = useState('upload'); // upload, info, rules, interview, complete
  const [isLoading, setIsLoading] = useState(false);
  const [parsedResumeData, setParsedResumeData] = useState(null);

  useEffect(() => {
    if (currentCandidate) {
      if (currentCandidate.resumeData) {
        if (currentCandidate.status === 'completed') {
          setCurrentStep('complete');
        } else if (currentCandidate.status === 'in-progress') {
          setCurrentStep('interview');
        } else {
          setCurrentStep('info');
        }
      }
    }
  }, [currentCandidate]);

  const handleResumeUpload = async (parsedData) => {
    setIsLoading(true);
    try {
      // Store the parsed data from the API
      setParsedResumeData(parsedData);
      setCurrentStep('info');
    } catch (error) {
      console.error('Error processing resume:', error);
      alert('Sorry, there was an error processing your resume. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInfoComplete = (formData) => {
    const candidateId = currentCandidate?.id || Date.now().toString();
    
    const candidateData = {
      id: candidateId,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      resumeData: parsedResumeData,
      createdAt: new Date().toISOString(),
      status: 'pending',
      score: 0,
      summary: '',
      chatHistory: [],
      currentQuestionIndex: 0,
      timeSpent: 0
    };
    
    if (!currentCandidate) {
      useStore.getState().addCandidate(candidateData);
      useStore.getState().setCurrentCandidate(candidateData);
    } else {
      updateCandidate(candidateId, candidateData);
    }
    
    setCurrentStep('rules');
  };

  const handleStartInterview = () => {
    setCurrentStep('interview');
    startInterview();
  };

  const startInterview = async () => {
    if (!currentCandidate) {
      console.error('No current candidate found');
      return;
    }
    
    const candidateId = currentCandidate.id;
    
    console.log('IntervieweeTab - Starting interview for candidate:', currentCandidate);
    
    // Simply update the candidate status to in-progress
    // The ChatInterface will handle fetching questions from /generate_questions
    updateCandidate(candidateId, { 
      status: 'in-progress',
      startTime: new Date().toISOString()
    });
    
    console.log('IntervieweeTab - Candidate status updated to in-progress');
    useStore.getState().startInterview(candidateId);
  };

  const handleInterviewComplete = (score, summary) => {
    if (!currentCandidate) {
      console.error('No current candidate found');
      return;
    }
    
    const candidateId = currentCandidate.id;
    updateCandidate(candidateId, {
      status: 'completed',
      score,
      summary,
      completedAt: new Date().toISOString()
    });
    
    addChatMessage(candidateId, {
      type: 'system',
      content: `Interview completed! Your score: ${score}/100. Thank you for your time!`
    });
    
    setCurrentStep('complete');
    useStore.getState().endInterview();
  };

  const handleRestart = () => {
    setCurrentStep('upload');
    useStore.getState().clearAllData();
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
          case 'upload':
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card>
                  <Space direction="vertical" size="large" style={{ width: '100%' }}>
                    <div style={{ textAlign: 'center' }}>
                      <UploadOutlined style={{ fontSize: '48px', color: '#1890ff', marginBottom: '16px' }} />
                      <Title level={2}>Upload Your Resume</Title>
                      <Text type="secondary" style={{ fontSize: '16px' }}>
                        Let's start by uploading your resume. I'll extract your information and prepare some personalized questions for you!
                      </Text>
                    </div>
                    <ResumeUploader 
                      onUpload={handleResumeUpload}
                      isLoading={isLoading}
                    />
                  </Space>
                </Card>
              </motion.div>
            );

      case 'info':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                <div style={{ textAlign: 'center' }}>
                  <UserOutlined style={{ fontSize: '48px', color: '#1890ff', marginBottom: '16px' }} />
                  <Title level={2}>Review Your Information</Title>
                  <Text type="secondary" style={{ fontSize: '16px' }}>
                    Please review and complete the information extracted from your resume.
                  </Text>
                </div>
                <ResumeDataDisplay 
                  parsedData={parsedResumeData}
                  onDataComplete={handleInfoComplete}
                />
              </Space>
            </Card>
          </motion.div>
        );

      case 'rules':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                <div style={{ textAlign: 'center' }}>
                  <FileTextOutlined style={{ fontSize: '48px', color: '#1890ff', marginBottom: '16px' }} />
                  <Title level={2}>Interview Rules</Title>
                  <Text type="secondary" style={{ fontSize: '16px' }}>
                    Please review the interview process before we begin.
                  </Text>
                </div>
                <InterviewRules onStartInterview={handleStartInterview} />
              </Space>
            </Card>
          </motion.div>
        );

      case 'interview':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <InterviewProgress candidate={currentCandidate} />
              <ChatInterface 
                candidate={currentCandidate}
                onInterviewComplete={handleInterviewComplete}
              />
            </Space>
          </motion.div>
        );

      case 'complete':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Result
              icon={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
              title="Interview Complete!"
              subTitle={
                <Space direction="vertical" size="middle">
                  <div>
                    <Text strong style={{ fontSize: '18px' }}>
                      Your Score: {currentCandidate.score}/100
                    </Text>
                  </div>
                  <div>
                    <Text type="secondary">
                      Time Taken: {Math.floor(currentCandidate.timeSpent / 60000)} minutes
                    </Text>
                  </div>
                </Space>
              }
              extra={[
                <Button 
                  key="dashboard" 
                  type="default"
                  onClick={() => useStore.getState().setActiveTab('interviewer')}
                >
                  View Dashboard
                </Button>,
                <Button 
                  key="new" 
                  type="primary"
                  icon={<RocketOutlined />}
                  onClick={handleRestart}
                >
                  Start New Interview
                </Button>,
              ]}
            >
              {currentCandidate.summary && (
                <Alert
                  message="AI Summary"
                  description={currentCandidate.summary}
                  type="info"
                  showIcon
                  style={{ marginTop: '24px' }}
                />
              )}
            </Result>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="interviewee-tab">
      <AnimatePresence mode="wait">
        {renderCurrentStep()}
      </AnimatePresence>
    </div>
  );
};


export default IntervieweeTab;
