import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Card, 
  Table, 
  Tag, 
  Button, 
  Space, 
  Typography, 
  Row, 
  Col, 
  Statistic,
  Avatar,
  Tooltip
} from 'antd';
import { 
  UserOutlined, 
  TrophyOutlined, 
  ClockCircleOutlined, 
  CheckCircleOutlined,
  EyeOutlined,
  MessageOutlined
} from '@ant-design/icons';
import { useStore } from '../store/useStore';
import CandidateDetail from './CandidateDetail';
import SearchAndFilter from './SearchAndFilter';

const { Title, Text } = Typography;

const InterviewerTab = () => {
  const { candidates, searchCandidates } = useStore();
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('score'); // score, name, date
  const [filterStatus, setFilterStatus] = useState('all'); // all, completed, in-progress, pending

  // Table columns configuration
  const columns = [
    {
      title: 'Candidate',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <Space>
          <Avatar 
            icon={<UserOutlined />} 
            style={{ 
              backgroundColor: '#6366f1',
              border: '2px solid #6366f1',
              boxShadow: '0 2px 4px rgba(99, 102, 241, 0.3)'
            }} 
          />
          <div>
            <Text strong style={{ fontSize: '16px', color: '#1e293b' }}>{text}</Text>
            <br />
            <Text style={{ fontSize: '13px', color: '#64748b', fontWeight: '500' }}>{record.email}</Text>
          </div>
        </Space>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const statusConfig = {
          'completed': { 
            color: '#10b981', 
            bgColor: '#ecfdf5',
            icon: <CheckCircleOutlined />, 
            text: 'Completed' 
          },
          'in-progress': { 
            color: '#f59e0b', 
            bgColor: '#fffbeb',
            icon: <ClockCircleOutlined />, 
            text: 'In Progress' 
          },
          'pending': { 
            color: '#6b7280', 
            bgColor: '#f9fafb',
            icon: <ClockCircleOutlined />, 
            text: 'Pending' 
          },
        };
        const config = statusConfig[status] || statusConfig['pending'];
        return (
          <Tag 
            style={{
              background: config.bgColor,
              border: `1px solid ${config.color}`,
              color: config.color,
              borderRadius: '12px',
              padding: '4px 12px',
              fontWeight: '600'
            }}
            icon={config.icon}
          >
            {config.text}
          </Tag>
        );
      },
    },
    {
      title: 'Score',
      dataIndex: 'score',
      key: 'score',
      render: (score) => {
        const scoreColor = score >= 80 ? '#f59e0b' : score >= 60 ? '#10b981' : '#ef4444';
        const bgColor = score >= 80 ? '#fffbeb' : score >= 60 ? '#ecfdf5' : '#fef2f2';
        return (
          <div style={{
            background: bgColor,
            border: `2px solid ${scoreColor}20`,
            borderRadius: '12px',
            padding: '8px 12px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <TrophyOutlined style={{ 
              color: scoreColor,
              fontSize: '16px',
              filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.1))'
            }} />
            <Text strong style={{ 
              color: scoreColor,
              fontSize: '15px',
              fontWeight: '700'
            }}>
              {score || 0}/100
            </Text>
          </div>
        );
      },
      sorter: (a, b) => (a.score || 0) - (b.score || 0),
    },
    {
      title: 'Date',
      dataIndex: 'createdAt',
      key: 'date',
      render: (date) => new Date(date).toLocaleDateString(),
      sorter: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Tooltip title="View Details">
            <Button 
              type="primary" 
              icon={<EyeOutlined />} 
              size="small"
              onClick={() => setSelectedCandidate(record)}
              style={{
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                boxShadow: '0 2px 4px rgba(99, 102, 241, 0.3)'
              }}
            >
              View
            </Button>
          </Tooltip>
          <Tooltip title="View Chat">
            <Button 
              icon={<MessageOutlined />} 
              size="small"
              onClick={() => setSelectedCandidate(record)}
              style={{
                background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                color: 'white',
                boxShadow: '0 2px 4px rgba(16, 185, 129, 0.3)'
              }}
            >
              Chat
            </Button>
          </Tooltip>
        </Space>
      ),
    },
  ];

  // Get filtered and sorted candidates
  const getFilteredCandidates = () => {
    let filtered = searchQuery 
      ? searchCandidates(searchQuery)
      : candidates;

    // Filter by status
    if (filterStatus !== 'all') {
      filtered = filtered.filter(candidate => candidate.status === filterStatus);
    }

    // Sort candidates
    switch (sortBy) {
      case 'name':
        return filtered.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
      case 'date':
        return filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      case 'score':
      default:
        return filtered.sort((a, b) => (b.score || 0) - (a.score || 0));
    }
  };

  const filteredCandidates = getFilteredCandidates();
  const completedCandidates = candidates.filter(c => c.status === 'completed');
  const inProgressCandidates = candidates.filter(c => c.status === 'in-progress');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {/* Dashboard Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card style={{
            background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
            border: '2px solid #e2e8f0',
            borderRadius: '20px',
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
          }}
          bodyStyle={{ padding: '40px' }}>
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <div style={{ textAlign: 'center' }}>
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
                  <TrophyOutlined style={{ 
                    fontSize: '64px', 
                    color: '#6366f1',
                    filter: 'drop-shadow(0 4px 8px rgba(99, 102, 241, 0.3))'
                  }} />
                </motion.div>
                <Title level={1} style={{ 
                  color: '#1e293b',
                  fontWeight: '800',
                  marginBottom: '12px',
                  fontSize: '32px'
                }}>
                  Interviewer Dashboard
                </Title>
                <Text style={{ 
                  fontSize: '18px',
                  color: '#64748b',
                  fontWeight: '500'
                }}>
                  Manage and review candidate interviews
                </Text>
              </div>
            </Space>
          </Card>
        </motion.div>

        {/* Statistics */}
        <Row gutter={[24, 24]}>
          <Col xs={12} sm={6}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card style={{
                background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
                border: '2px solid #3b82f6',
                borderRadius: '16px',
                boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.1)'
              }}
              bodyStyle={{ padding: '24px' }}>
                <Statistic
                  title={
                    <span style={{ fontSize: '14px', fontWeight: '600', color: '#1e40af' }}>
                      Total Candidates
                    </span>
                  }
                  value={candidates.length}
                  prefix={<UserOutlined style={{ color: '#3b82f6' }} />}
                  valueStyle={{ color: '#1e40af', fontWeight: '700', fontSize: '24px' }}
                />
              </Card>
            </motion.div>
          </Col>
          <Col xs={12} sm={6}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card style={{
                background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
                border: '2px solid #10b981',
                borderRadius: '16px',
                boxShadow: '0 4px 6px -1px rgba(16, 185, 129, 0.1)'
              }}
              bodyStyle={{ padding: '24px' }}>
                <Statistic
                  title={
                    <span style={{ fontSize: '14px', fontWeight: '600', color: '#065f46' }}>
                      Completed
                    </span>
                  }
                  value={completedCandidates.length}
                  prefix={<CheckCircleOutlined style={{ color: '#10b981' }} />}
                  valueStyle={{ color: '#065f46', fontWeight: '700', fontSize: '24px' }}
                />
              </Card>
            </motion.div>
          </Col>
          <Col xs={12} sm={6}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Card style={{
                background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
                border: '2px solid #f59e0b',
                borderRadius: '16px',
                boxShadow: '0 4px 6px -1px rgba(245, 158, 11, 0.1)'
              }}
              bodyStyle={{ padding: '24px' }}>
                <Statistic
                  title={
                    <span style={{ fontSize: '14px', fontWeight: '600', color: '#92400e' }}>
                      In Progress
                    </span>
                  }
                  value={inProgressCandidates.length}
                  prefix={<ClockCircleOutlined style={{ color: '#f59e0b' }} />}
                  valueStyle={{ color: '#92400e', fontWeight: '700', fontSize: '24px' }}
                />
              </Card>
            </motion.div>
          </Col>
          <Col xs={12} sm={6}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <Card style={{
                background: 'linear-gradient(135deg, #faf5ff 0%, #e9d5ff 100%)',
                border: '2px solid #8b5cf6',
                borderRadius: '16px',
                boxShadow: '0 4px 6px -1px rgba(139, 92, 246, 0.1)'
              }}
              bodyStyle={{ padding: '24px' }}>
                <Statistic
                  title={
                    <span style={{ fontSize: '14px', fontWeight: '600', color: '#6b21a8' }}>
                      Average Score
                    </span>
                  }
                  value={completedCandidates.length > 0 
                    ? Math.round(completedCandidates.reduce((sum, c) => sum + (c.score || 0), 0) / completedCandidates.length)
                    : 0
                  }
                  suffix="/ 100"
                  prefix={<TrophyOutlined style={{ color: '#8b5cf6' }} />}
                  valueStyle={{ color: '#6b21a8', fontWeight: '700', fontSize: '24px' }}
                />
              </Card>
            </motion.div>
          </Col>
        </Row>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Card 
            title={
              <span style={{ fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>
                🔍 Search & Filter
              </span>
            }
            style={{
              background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
              border: '2px solid #e2e8f0',
              borderRadius: '16px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
          >
            <SearchAndFilter
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              sortBy={sortBy}
              onSortChange={setSortBy}
              filterStatus={filterStatus}
              onFilterChange={setFilterStatus}
            />
          </Card>
        </motion.div>

        {/* Candidates Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Card 
            title={
              <span style={{ fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>
                📋 Candidate List
              </span>
            }
            style={{
              background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
              border: '2px solid #e2e8f0',
              borderRadius: '16px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
          >
            <Table
              columns={columns}
              dataSource={filteredCandidates}
              rowKey="id"
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showQuickJumper: true,
                showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} candidates`,
                style: { marginTop: '16px' }
              }}
              locale={{
                emptyText: (
                  <div style={{ textAlign: 'center', padding: '60px 40px' }}>
                    <UserOutlined style={{ 
                      fontSize: '64px', 
                      color: '#d1d5db', 
                      marginBottom: '20px' 
                    }} />
                    <Title level={3} style={{ color: '#64748b', marginBottom: '12px' }}>
                      No candidates found
                    </Title>
                    <Text style={{ color: '#9ca3af', fontSize: '16px' }}>
                      Try adjusting your search or filter criteria
                    </Text>
                  </div>
                )
              }}
              style={{
                borderRadius: '12px',
                overflow: 'hidden'
              }}
            />
          </Card>
        </motion.div>
      </Space>

      <AnimatePresence>
        {selectedCandidate && (
          <CandidateDetail
            candidate={selectedCandidate}
            onClose={() => setSelectedCandidate(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default InterviewerTab;