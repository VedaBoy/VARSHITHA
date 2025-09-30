import React from 'react';
import { motion } from 'framer-motion';
import { Progress, Card, Row, Col, Typography, Space, Badge } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined, ThunderboltOutlined } from '@ant-design/icons';

const { Text } = Typography;

const ProgressBar = ({ currentQuestion, totalQuestions = 6 }) => {
  const steps = [
    { 
      id: 1, 
      label: 'Easy 1', 
      difficulty: 'easy', 
      color: '#10b981',
      gradient: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
      bgColor: '#ecfdf5',
      borderColor: '#bbf7d0'
    },
    { 
      id: 2, 
      label: 'Easy 2', 
      difficulty: 'easy', 
      color: '#10b981',
      gradient: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
      bgColor: '#ecfdf5',
      borderColor: '#bbf7d0'
    },
    { 
      id: 3, 
      label: 'Medium 1', 
      difficulty: 'medium', 
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
      bgColor: '#fffbeb',
      borderColor: '#fde68a'
    },
    { 
      id: 4, 
      label: 'Medium 2', 
      difficulty: 'medium', 
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
      bgColor: '#fffbeb',
      borderColor: '#fde68a'
    },
    { 
      id: 5, 
      label: 'Hard 1', 
      difficulty: 'hard', 
      color: '#ef4444',
      gradient: 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)',
      bgColor: '#fef2f2',
      borderColor: '#fecaca'
    },
    { 
      id: 6, 
      label: 'Hard 2', 
      difficulty: 'hard', 
      color: '#ef4444',
      gradient: 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)',
      bgColor: '#fef2f2',
      borderColor: '#fecaca'
    }
  ];

  const progressPercentage = ((currentQuestion - 1) / (totalQuestions - 1)) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Card 
        title={
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Space>
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                }}
                transition={{ 
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <ClockCircleOutlined style={{ 
                  fontSize: '20px', 
                  color: '#6366f1',
                  filter: 'drop-shadow(0 2px 4px rgba(99, 102, 241, 0.3))'
                }} />
              </motion.div>
              <span style={{ 
                fontSize: '18px', 
                fontWeight: '700',
                color: '#1e293b'
              }}>
                Interview Progress
              </span>
            </Space>
          </motion.div>
        }
        extra={
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Space>
              <div style={{
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                padding: '8px 16px',
                borderRadius: '20px',
                color: 'white',
                fontWeight: '700',
                fontSize: '16px',
                boxShadow: '0 4px 8px rgba(99, 102, 241, 0.3)'
              }}>
                Question {currentQuestion} of {totalQuestions}
              </div>
            </Space>
          </motion.div>
        }
        style={{ 
          marginBottom: '24px',
          background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
          border: '2px solid #e2e8f0',
          borderRadius: '20px',
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
        }}
        headStyle={{
          background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
          borderRadius: '18px 18px 0 0',
          borderBottom: '2px solid #e2e8f0',
          padding: '16px 24px'
        }}
        bodyStyle={{
          padding: '24px'
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div style={{ marginBottom: '32px' }}>
            <Progress
              percent={progressPercentage}
              strokeColor={{
                '0%': '#6366f1',
                '50%': '#8b5cf6',
                '100%': '#ec4899',
              }}
              trailColor="#e2e8f0"
              strokeWidth={12}
              style={{ 
                marginBottom: '12px'
              }}
              showInfo={false}
            />
            <div style={{ 
              textAlign: 'center',
              marginTop: '8px'
            }}>
              <Text style={{ 
                fontSize: '14px',
                color: '#64748b',
                fontWeight: '500'
              }}>
                {Math.round(progressPercentage)}% Complete
              </Text>
            </div>
          </div>
        
          <Row gutter={[16, 24]}>
            {steps.map((step, index) => {
              const isCompleted = index < currentQuestion - 1;
              const isCurrent = index === currentQuestion - 1;
              const isUpcoming = index > currentQuestion - 1;
              
              return (
                <Col xs={8} sm={4} key={step.id}>
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ 
                      scale: isCurrent ? [1, 1.1, 1] : 1,
                      opacity: 1,
                      y: isCurrent ? [0, -5, 0] : 0
                    }}
                    transition={{ 
                      scale: isCurrent ? { repeat: Infinity, duration: 2, ease: "easeInOut" } : { duration: 0.3 },
                      opacity: { duration: 0.3, delay: index * 0.1 },
                      y: isCurrent ? { repeat: Infinity, duration: 2, ease: "easeInOut" } : { duration: 0.3 }
                    }}
                    style={{ textAlign: 'center' }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Badge 
                        count={isCurrent ? (
                          <motion.div
                            animate={{ 
                              scale: [1, 1.2, 1],
                              rotate: [0, 180, 360]
                            }}
                            transition={{ 
                              duration: 1.5,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          >
                            <ThunderboltOutlined style={{ color: '#fff', fontSize: '12px' }} />
                          </motion.div>
                        ) : 0}
                        style={{ 
                          backgroundColor: isCurrent ? step.color : 'transparent',
                          boxShadow: isCurrent ? `0 0 0 3px ${step.color}40, 0 0 20px ${step.color}60` : 'none'
                        }}
                      >
                        <div
                          style={{
                            width: '56px',
                            height: '56px',
                            borderRadius: '50%',
                            background: isCompleted ? step.gradient : 
                                       isCurrent ? step.gradient : 
                                       'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)',
                            border: `3px solid ${isCompleted ? step.color : 
                                               isCurrent ? step.color : 
                                               '#d1d5db'}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 12px',
                            transition: 'all 0.3s ease',
                            cursor: 'pointer',
                            boxShadow: isCompleted ? `0 4px 12px ${step.color}40` :
                                         isCurrent ? `0 8px 20px ${step.color}50` :
                                         '0 2px 4px rgba(0,0,0,0.1)'
                          }}
                        >
                          {isCompleted ? (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring", stiffness: 200 }}
                            >
                              <CheckCircleOutlined style={{ 
                                fontSize: '24px', 
                                color: '#fff',
                                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
                              }} />
                            </motion.div>
                          ) : (
                            <Text 
                              strong 
                              style={{ 
                                color: isCurrent ? '#fff' : 
                                       isUpcoming ? '#9ca3af' : '#64748b',
                                fontSize: '18px',
                                fontWeight: '700',
                                filter: isCurrent ? 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' : 'none'
                              }}
                            >
                              {step.id}
                            </Text>
                          )}
                        </div>
                      </Badge>
                    </motion.div>
                    
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ marginBottom: '4px' }}>
                        <Text 
                          strong 
                          style={{ 
                            fontSize: '11px',
                            color: isCompleted ? step.color : 
                                   isCurrent ? step.color : '#9ca3af',
                            textTransform: 'uppercase',
                            letterSpacing: '0.8px',
                            fontWeight: '700'
                          }}
                        >
                          {step.difficulty}
                        </Text>
                      </div>
                      <div>
                        <Text 
                          style={{ 
                            fontSize: '13px',
                            color: isCompleted ? '#1e293b' : 
                                   isCurrent ? '#1e293b' : '#9ca3af',
                            fontWeight: isCompleted || isCurrent ? 700 : 500
                          }}
                        >
                          {step.label}
                        </Text>
                      </div>
                    </div>
                  </motion.div>
                </Col>
              );
            })}
          </Row>
        </motion.div>
      </Card>
    </motion.div>
  );
};

export default ProgressBar;
