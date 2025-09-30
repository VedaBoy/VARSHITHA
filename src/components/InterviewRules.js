import React from 'react';
import { motion } from 'framer-motion';
import { Card, Typography, Row, Col, Button, Divider } from 'antd';
import { 
  RobotOutlined, 
  BarChartOutlined, 
  MessageOutlined, 
  ClockCircleOutlined, 
  SyncOutlined, 
  TrophyOutlined,
  RocketOutlined,
  AimOutlined
} from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const InterviewRules = ({ onStartInterview }) => {
  const rules = [
    {
      icon: <RobotOutlined />,
      title: "AI-Generated Questions",
      description: "AI will dynamically generate questions for the Full Stack (React/Node) role, shown one by one.",
      color: '#6366f1',
      gradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
      bgColor: '#eff6ff'
    },
    {
      icon: <BarChartOutlined />,
      title: "Question Structure",
      description: "Total 6 questions: 2 Easy → 2 Medium → 2 Hard.",
      color: '#10b981',
      gradient: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
      bgColor: '#ecfdf5'
    },
    {
      icon: <MessageOutlined />,
      title: "Chat Interface",
      description: "Questions appear in a chat interface, one at a time.",
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
      bgColor: '#fffbeb'
    },
    {
      icon: <ClockCircleOutlined />,
      title: "Timers Per Question",
      description: "Easy = 20s, Medium = 60s, Hard = 120s.",
      color: '#ef4444',
      gradient: 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)',
      bgColor: '#fef2f2'
    },
    {
      icon: <SyncOutlined />,
      title: "Auto-Submit",
      description: "When the timer runs out, the system automatically submits the current answer and moves to the next question.",
      color: '#8b5cf6',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
      bgColor: '#faf5ff'
    },
    {
      icon: <TrophyOutlined />,
      title: "Final Evaluation",
      description: "After all 6 questions, the AI calculates a final score and generates a short summary of the candidate's performance.",
      color: '#ec4899',
      gradient: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
      bgColor: '#fdf2f8'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{ width: '100%' }}
    >
      <Card
        style={{
          background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
          border: '2px solid #e2e8f0',
          borderRadius: '24px',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          overflow: 'hidden'
        }}
        bodyStyle={{ padding: '40px' }}
      >
        {/* Header Section */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ textAlign: 'center', marginBottom: '40px' }}
        >
          <motion.div
            animate={{ 
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              repeatDelay: 2
            }}
            style={{ marginBottom: '20px' }}
          >
            <AimOutlined style={{ 
              fontSize: '64px', 
              color: '#6366f1',
              filter: 'drop-shadow(0 4px 8px rgba(99, 102, 241, 0.3))'
            }} />
          </motion.div>
          
          <Title level={1} style={{ 
            color: '#1e293b',
            fontWeight: '800',
            marginBottom: '16px',
            fontSize: '36px'
          }}>
            Interview Flow
          </Title>
          
          <Paragraph style={{ 
            fontSize: '18px',
            color: '#64748b',
            fontWeight: '500',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Get ready for your AI-powered interview! Here's how it works:
          </Paragraph>
        </motion.div>

        <Divider style={{ 
          borderColor: '#e2e8f0',
          margin: '40px 0'
        }} />

        {/* Rules Grid */}
        <Row gutter={[24, 24]}>
          {rules.map((rule, index) => (
            <Col xs={24} sm={12} lg={8} key={index}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                style={{ height: '100%' }}
              >
                <Card
                  style={{
                    height: '100%',
                    background: rule.bgColor,
                    border: `2px solid ${rule.color}20`,
                    borderRadius: '16px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    transition: 'all 0.3s ease'
                  }}
                  bodyStyle={{ padding: '24px' }}
                  hoverable
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    style={{ textAlign: 'center' }}
                  >
                    <motion.div
                      animate={{ 
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 3,
                        delay: index * 0.2
                      }}
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        background: rule.gradient,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 20px',
                        boxShadow: `0 8px 16px ${rule.color}40`
                      }}
                    >
                      <div style={{ 
                        fontSize: '24px', 
                        color: 'white',
                        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
                      }}>
                        {rule.icon}
                      </div>
                    </motion.div>
                    
                    <Title level={4} style={{ 
                      color: '#1e293b',
                      fontWeight: '700',
                      marginBottom: '12px'
                    }}>
                      {rule.title}
                    </Title>
                    
                    <Paragraph style={{ 
                      color: '#64748b',
                      fontSize: '14px',
                      lineHeight: '1.6',
                      margin: 0
                    }}>
                      {rule.description}
                    </Paragraph>
                  </motion.div>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>

        <Divider style={{ 
          borderColor: '#e2e8f0',
          margin: '40px 0'
        }} />

        {/* Summary Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Row gutter={[16, 16]} style={{ marginBottom: '32px' }}>
            <Col xs={24} sm={8}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                style={{
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  padding: '20px',
                  borderRadius: '16px',
                  textAlign: 'center',
                  color: 'white',
                  boxShadow: '0 8px 16px rgba(99, 102, 241, 0.3)'
                }}
              >
                <AimOutlined style={{ fontSize: '32px', marginBottom: '12px' }} />
                <div style={{ fontSize: '16px', fontWeight: '700' }}>
                  6 Total Questions
                </div>
              </motion.div>
            </Col>
            
            <Col xs={24} sm={8}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                style={{
                  background: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
                  padding: '20px',
                  borderRadius: '16px',
                  textAlign: 'center',
                  color: 'white',
                  boxShadow: '0 8px 16px rgba(245, 158, 11, 0.3)'
                }}
              >
                <ClockCircleOutlined style={{ fontSize: '32px', marginBottom: '12px' }} />
                <div style={{ fontSize: '16px', fontWeight: '700' }}>
                  Timed Responses
                </div>
              </motion.div>
            </Col>
            
            <Col xs={24} sm={8}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
                  padding: '20px',
                  borderRadius: '16px',
                  textAlign: 'center',
                  color: 'white',
                  boxShadow: '0 8px 16px rgba(16, 185, 129, 0.3)'
                }}
              >
                <BarChartOutlined style={{ fontSize: '32px', marginBottom: '12px' }} />
                <div style={{ fontSize: '16px', fontWeight: '700' }}>
                  Instant Scoring
                </div>
              </motion.div>
            </Col>
          </Row>

          {/* Start Interview Button */}
          <div style={{ textAlign: 'center' }}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Button
                type="primary"
                size="large"
                onClick={onStartInterview}
                icon={<RocketOutlined />}
                style={{
                  height: '64px',
                  fontSize: '20px',
                  fontWeight: '700',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  border: 'none',
                  boxShadow: '0 12px 24px -4px rgba(99, 102, 241, 0.4)',
                  padding: '0 40px'
                }}
              >
                Start Interview
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </Card>
    </motion.div>
  );
};

export default InterviewRules;
