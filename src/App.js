import React, { useState, useEffect } from 'react';
import './App.css';
import { motion, AnimatePresence } from 'framer-motion';
import { ConfigProvider, Layout, Tabs, Card, Typography, Space, Button } from 'antd';
import { UserOutlined, DashboardOutlined, RocketOutlined } from '@ant-design/icons';
import { useStore } from './store/useStore';
import IntervieweeTab from './components/IntervieweeTab';
import InterviewerTab from './components/InterviewerTab';
import WelcomeBackModal from './components/WelcomeBackModal';

const { Header, Content } = Layout;
const { Title } = Typography;

function App() {
  const { 
    activeTab, 
    setActiveTab, 
    candidates, 
    currentCandidate, 
    interviewInProgress,
    loadFromStorage 
  } = useStore();
  
  const [showWelcomeBack, setShowWelcomeBack] = useState(false);

  useEffect(() => {
    // Load data from localStorage on app start
    loadFromStorage();
  }, []); // Empty dependency array - only run once on mount

  useEffect(() => {
    // Check if there's an unfinished session
    const hasUnfinishedSession = interviewInProgress && currentCandidate;
    if (hasUnfinishedSession) {
      setShowWelcomeBack(true);
    }
  }, [interviewInProgress, currentCandidate]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleWelcomeBackClose = () => {
    setShowWelcomeBack(false);
  };

  const tabItems = [
    {
      key: 'interviewee',
      label: (
        <Space>
          <UserOutlined />
          Interviewee (Chat)
        </Space>
      ),
      children: (
        <motion.div
          key="interviewee"
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 300, opacity: 0 }}
          transition={{ duration: 0.4, type: "spring", bounce: 0.2 }}
        >
          <IntervieweeTab />
        </motion.div>
      ),
    },
    {
      key: 'interviewer',
      label: (
        <Space>
          <DashboardOutlined />
          Interviewer (Dashboard)
        </Space>
      ),
      children: (
        <motion.div
          key="interviewer"
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -300, opacity: 0 }}
          transition={{ duration: 0.4, type: "spring", bounce: 0.2 }}
        >
          <InterviewerTab />
        </motion.div>
      ),
    },
  ];

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#6366f1',
          colorSuccess: '#10b981',
          colorWarning: '#f59e0b',
          colorError: '#ef4444',
          colorInfo: '#3b82f6',
          borderRadius: 12,
          fontSize: 14,
          colorBgContainer: '#ffffff',
          colorBgElevated: '#f8fafc',
          colorBgLayout: '#f1f5f9',
          colorText: '#1e293b',
          colorTextSecondary: '#64748b',
          colorBorder: '#e2e8f0',
          colorBorderSecondary: '#f1f5f9',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          boxShadowSecondary: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        },
        components: {
          Card: {
            borderRadius: 16,
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          },
          Button: {
            borderRadius: 8,
            fontWeight: 500,
          },
          Input: {
            borderRadius: 8,
          },
          Table: {
            borderRadius: 12,
          },
        },
      }}
    >
      <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
        <Header 
          style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '0 24px', 
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            border: 'none'
          }}
        >
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Space align="center">
              <motion.div
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3
                }}
              >
                <RocketOutlined style={{ fontSize: '28px', color: '#ffffff' }} />
              </motion.div>
              <Title level={2} style={{ margin: 0, color: '#ffffff', fontWeight: '700' }}>
                AI Interview Assistant
              </Title>
            </Space>
          </motion.div>
          
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Space>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  type="text" 
                  icon={<UserOutlined />}
                  style={{ 
                    color: '#ffffff',
                    fontSize: '16px',
                    fontWeight: '500',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                    padding: '8px 16px',
                    background: 'rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  {candidates.length} Candidates
                </Button>
              </motion.div>
            </Space>
          </motion.div>
        </Header>

        <Content style={{ 
          padding: '24px', 
          maxWidth: '1200px', 
          margin: '0 auto', 
          width: '100%',
          background: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)',
          minHeight: 'calc(100vh - 64px)'
        }}>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card 
              style={{ 
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                borderRadius: '20px',
                border: 'none',
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)'
              }}
              bodyStyle={{ padding: 0 }}
            >
              <Tabs
                activeKey={activeTab}
                onChange={handleTabChange}
                items={tabItems}
                size="large"
                style={{ padding: '0 24px' }}
                tabBarStyle={{ 
                  marginBottom: 0,
                  background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
                  borderRadius: '20px 20px 0 0',
                  padding: '0 24px',
                  borderBottom: '1px solid rgba(0,0,0,0.05)'
                }}
              />
            </Card>
          </motion.div>
        </Content>

        <AnimatePresence>
          {showWelcomeBack && (
            <WelcomeBackModal onClose={handleWelcomeBackClose} />
          )}
        </AnimatePresence>
      </Layout>
    </ConfigProvider>
  );
}

export default App;
