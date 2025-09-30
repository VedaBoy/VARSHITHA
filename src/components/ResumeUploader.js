import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Card, Typography, Space, Alert, Spin } from 'antd';
import { FileTextOutlined, InboxOutlined } from '@ant-design/icons';

const { Dragger } = Upload;
const { Text, Title } = Typography;

const ResumeUploader = ({ onUpload, isLoading }) => {
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleFile = async (file) => {
    // Validate file type
    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      alert('Please upload a PDF or DOCX file only.');
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB.');
      return;
    }

    setUploadedFile(file);
    
    try {
      // First upload the file to get a file path
      console.log('ResumeUploader - uploading file to server...');
      const filePath = await uploadFileToServer(file);
      console.log('ResumeUploader - file uploaded, path:', filePath);
      
      // Then call the parse_resume API
      console.log('ResumeUploader - calling parse_resume API...');
      const parsedData = await parseResumeAPI(filePath);
      console.log('ResumeUploader - resume parsed successfully');
      
      // Add the file path to the parsed data for use in interviews
      const dataWithFilePath = {
        ...parsedData,
        file_path: filePath
      };
      
      console.log('ResumeUploader - sending to parent:', dataWithFilePath);
      onUpload(dataWithFilePath);
    } catch (error) {
      console.error('Error processing resume:', error);
      alert('Error processing resume. Please try again.');
    }
  };

  // Upload file to server and get file path
  const uploadFileToServer = async (file) => {
    console.log('ResumeUploader - uploadFileToServer called with file:', file.name);
    
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await fetch('http://127.0.0.1:8000/upload_resume', {
      method: 'POST',
      body: formData,
    });
    
    console.log('ResumeUploader - upload_resume response status:', response.status);
    console.log('ResumeUploader - upload_resume response ok:', response.ok);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('ResumeUploader - upload_resume error response:', errorText);
      throw new Error(`Failed to upload file: ${response.status} ${errorText}`);
    }
    
    const result = await response.json();
    console.log('ResumeUploader - upload result:', result);
    return result.file_path;
  };

  // Call the parse_resume API endpoint
  const parseResumeAPI = async (filePath) => {
    console.log('ResumeUploader - parseResumeAPI called with filePath:', filePath);
    
    const response = await fetch('http://127.0.0.1:8000/parse_resume', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        file_path: filePath
      }),
    });
    
    console.log('ResumeUploader - parse_resume response status:', response.status);
    console.log('ResumeUploader - parse_resume response ok:', response.ok);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('ResumeUploader - parse_resume error response:', errorText);
      throw new Error(`Failed to parse resume: ${response.status} ${errorText}`);
    }
    
    const result = await response.json();
    console.log('ResumeUploader - parse result:', result);
    return result;
  };


  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      {isLoading ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card style={{ 
            textAlign: 'center', 
            padding: '60px 40px',
            background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
            border: '2px dashed #6366f1',
            borderRadius: '20px'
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
                fontWeight: '600'
              }}>
                Processing your resume...
              </Title>
              <Text type="secondary" style={{ fontSize: '16px' }}>
                Extracting information and preparing personalized questions
              </Text>
            </div>
          </Card>
        </motion.div>
      ) : uploadedFile ? (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card style={{ 
            textAlign: 'center', 
            padding: '40px 20px',
            background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
            border: '2px solid #10b981',
            borderRadius: '20px'
          }}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            >
              <FileTextOutlined style={{ 
                fontSize: '64px', 
                color: '#10b981', 
                marginBottom: '20px',
                filter: 'drop-shadow(0 4px 8px rgba(16, 185, 129, 0.3))'
              }} />
            </motion.div>
            <Title level={2} style={{ 
              color: '#10b981', 
              margin: '20px 0 12px 0',
              fontWeight: '700'
            }}>
              Resume Uploaded Successfully!
            </Title>
            <Text style={{ 
              fontSize: '16px',
              color: '#059669',
              fontWeight: '500'
            }}>
              {uploadedFile.name}
            </Text>
          </Card>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Dragger
            name="file"
            multiple={false}
            accept=".pdf,.docx"
            beforeUpload={() => false}
            onChange={(info) => {
              if (info.fileList.length > 0) {
                handleFile(info.fileList[0].originFileObj);
              }
            }}
            style={{ 
              padding: '60px 40px',
              background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
              border: '3px dashed #6366f1',
              borderRadius: '20px',
              transition: 'all 0.3s ease'
            }}
          >
            <motion.div
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 1
                }}
              >
                <InboxOutlined style={{ 
                  fontSize: '64px', 
                  color: '#6366f1',
                  filter: 'drop-shadow(0 4px 8px rgba(99, 102, 241, 0.3))'
                }} />
              </motion.div>
              <Title level={2} style={{ 
                color: '#6366f1', 
                margin: '24px 0 12px 0',
                fontWeight: '700'
              }}>
                Drop your resume here
              </Title>
              <Text style={{ 
                fontSize: '18px',
                color: '#64748b',
                fontWeight: '500'
              }}>
                or click to browse files
              </Text>
              <div style={{ marginTop: '24px' }}>
                <Space size="large">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Text 
                      style={{ 
                        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                        color: 'white',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        fontWeight: '600',
                        fontSize: '14px'
                      }}
                    >
                      PDF
                    </Text>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Text 
                      style={{ 
                        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                        color: 'white',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        fontWeight: '600',
                        fontSize: '14px'
                      }}
                    >
                      DOCX
                    </Text>
                  </motion.div>
                </Space>
              </div>
            </motion.div>
          </Dragger>
        </motion.div>
      )}
      
      {!isLoading && !uploadedFile && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Alert
            message={
              <span style={{ fontSize: '16px', fontWeight: '600' }}>
                💡 Tips for better results:
              </span>
            }
            description={
              <ul style={{ 
                margin: 0, 
                paddingLeft: '20px',
                fontSize: '14px',
                lineHeight: '1.6'
              }}>
                <li>Make sure your contact information is clearly visible</li>
                <li>Use a clean, readable format</li>
                <li>Include your skills and experience</li>
              </ul>
            }
            type="info"
            showIcon
            style={{
              background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
              border: '1px solid #3b82f6',
              borderRadius: '12px',
              boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.1)'
            }}
          />
        </motion.div>
      )}
    </Space>
  );
};

export default ResumeUploader;
