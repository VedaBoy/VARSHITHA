import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, Form, Input, Button, Space, Typography, Alert, Row, Col, Tag } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, CheckCircleOutlined, EditOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const ResumeDataDisplay = ({ parsedData, onDataComplete }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    console.log('ResumeDataDisplay - parsedData received:', parsedData);
    if (parsedData) {
      // Handle different possible data structures from the API
      let extractedData = {};
      
      if (parsedData.data) {
        // If data is nested under 'data' property
        extractedData = parsedData.data;
      } else if (parsedData.name || parsedData.email || parsedData.phone) {
        // If data is directly in the response
        extractedData = parsedData;
      }
      
      console.log('ResumeDataDisplay - extracted data:', extractedData);
      setFormData({
        name: extractedData.name || '',
        email: extractedData.email || '',
        phone: extractedData.phone || ''
      });
    }
  }, [parsedData]);

  useEffect(() => {
    // Check if all required fields are filled
    const hasName = formData.name.trim() !== '';
    const hasEmail = formData.email.trim() !== '';
    const hasPhone = formData.phone.trim() !== '';
    
    setIsComplete(hasName && hasEmail && hasPhone);
  }, [formData]);

  const handleContinue = () => {
    if (isComplete) {
      // Include the file_path from parsedData
      const completeData = {
        ...formData,
        file_path: parsedData?.file_path
      };
      onDataComplete(completeData);
    }
  };

  const missingFields = parsedData?.missing_fields || parsedData?.missingFields || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <motion.div 
          style={{ textAlign: 'center' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <CheckCircleOutlined style={{ 
              fontSize: '48px', 
              color: '#10b981', 
              marginBottom: '16px',
              filter: 'drop-shadow(0 4px 8px rgba(16, 185, 129, 0.3))'
            }} />
          </motion.div>
          <Title level={2} style={{ 
            color: '#1e293b',
            fontWeight: '700',
            marginBottom: '12px'
          }}>
            Resume Information
          </Title>
          <Text style={{ 
            fontSize: '16px',
            color: '#64748b',
            fontWeight: '500'
          }}>
            {parsedData?.message || 'Here\'s what I found in your resume. Please review and complete any missing information.'}
          </Text>
        </motion.div>

          <Form layout="vertical">
            <Row gutter={[16, 16]}>
              <Col span={24}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <Form.Item 
                    label={
                      <span style={{ fontSize: '16px', fontWeight: '600', color: '#1e293b' }}>
                        Name
                      </span>
                    } 
                    required
                  >
                    <Input
                      size="large"
                      prefix={<UserOutlined style={{ color: '#6366f1' }} />}
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      suffix={
                        <Tag 
                          color={missingFields.includes('name') ? '#ef4444' : '#10b981'}
                          style={{ 
                            fontWeight: '600',
                            borderRadius: '12px'
                          }}
                        >
                          {missingFields.includes('name') ? 'Missing' : 'Found'}
                        </Tag>
                      }
                      style={{
                        borderRadius: '12px',
                        border: `2px solid ${missingFields.includes('name') ? '#fecaca' : '#bbf7d0'}`,
                        background: missingFields.includes('name') ? '#fef2f2' : '#f0fdf4'
                      }}
                    />
                  </Form.Item>
                </motion.div>
              </Col>

              <Col span={24}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <Form.Item 
                    label={
                      <span style={{ fontSize: '16px', fontWeight: '600', color: '#1e293b' }}>
                        Email
                      </span>
                    } 
                    required
                  >
                    <Input
                      size="large"
                      prefix={<MailOutlined style={{ color: '#6366f1' }} />}
                      type="email"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      suffix={
                        <Tag 
                          color={missingFields.includes('email') ? '#ef4444' : '#10b981'}
                          style={{ 
                            fontWeight: '600',
                            borderRadius: '12px'
                          }}
                        >
                          {missingFields.includes('email') ? 'Missing' : 'Found'}
                        </Tag>
                      }
                      style={{
                        borderRadius: '12px',
                        border: `2px solid ${missingFields.includes('email') ? '#fecaca' : '#bbf7d0'}`,
                        background: missingFields.includes('email') ? '#fef2f2' : '#f0fdf4'
                      }}
                    />
                  </Form.Item>
                </motion.div>
              </Col>

              <Col span={24}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <Form.Item 
                    label={
                      <span style={{ fontSize: '16px', fontWeight: '600', color: '#1e293b' }}>
                        Phone
                      </span>
                    } 
                    required
                  >
                    <Input
                      size="large"
                      prefix={<PhoneOutlined style={{ color: '#6366f1' }} />}
                      type="tel"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      suffix={
                        <Tag 
                          color={missingFields.includes('phone') ? '#ef4444' : '#10b981'}
                          style={{ 
                            fontWeight: '600',
                            borderRadius: '12px'
                          }}
                        >
                          {missingFields.includes('phone') ? 'Missing' : 'Found'}
                        </Tag>
                      }
                      style={{
                        borderRadius: '12px',
                        border: `2px solid ${missingFields.includes('phone') ? '#fecaca' : '#bbf7d0'}`,
                        background: missingFields.includes('phone') ? '#fef2f2' : '#f0fdf4'
                      }}
                    />
                  </Form.Item>
                </motion.div>
              </Col>
            </Row>
          </Form>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            {isComplete ? (
              <Alert
                message={
                  <span style={{ fontSize: '16px', fontWeight: '600' }}>
                    ✅ All information complete!
                  </span>
                }
                description="You're ready to proceed to the interview rules."
                type="success"
                showIcon
                icon={<CheckCircleOutlined />}
                style={{
                  background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
                  border: '1px solid #10b981',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px -1px rgba(16, 185, 129, 0.1)'
                }}
              />
            ) : (
              <Alert
                message={
                  <span style={{ fontSize: '16px', fontWeight: '600' }}>
                    ⚠️ Please complete all required fields
                  </span>
                }
                description="Fill in any missing information to continue."
                type="warning"
                showIcon
                style={{
                  background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
                  border: '1px solid #f59e0b',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px -1px rgba(245, 158, 11, 0.1)'
                }}
              />
            )}
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <Button
              type="primary"
              size="large"
              block
              icon={<EditOutlined />}
              onClick={handleContinue}
              disabled={!isComplete}
              style={{ 
                height: '56px', 
                fontSize: '18px',
                fontWeight: '600',
                borderRadius: '12px',
                background: isComplete ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)' : '#d1d5db',
                border: 'none',
                boxShadow: isComplete ? '0 8px 16px -4px rgba(99, 102, 241, 0.4)' : 'none'
              }}
            >
              Continue to Interview Rules
            </Button>
          </motion.div>
        </Space>
      </Card>
    </motion.div>
  );
};

export default ResumeDataDisplay;