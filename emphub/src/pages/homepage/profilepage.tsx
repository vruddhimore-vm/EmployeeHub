import React from 'react';
import { Card, Typography, Button } from 'antd';
import { useNavigate } from 'react-router-dom';

const { Title, Paragraph } = Typography;

const Profile = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // localStorage.removeItem('token');
    // localStorage.removeItem('refreshToken');
    navigate('/');
  };

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#f0f2f5',
        padding: '20px',
      }}
    >
      <Card
        style={{
          width: '100%',
          maxWidth: 600,
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        }}
      >
        <Title level={2} style={{ textAlign: 'center' }}>
          Profile
        </Title>
        <Paragraph>
          Welcome to your profile page! This page is displayed after successful login.
        </Paragraph>
        <div style={{ marginTop: '20px' }}>
          <Button
            type="primary"
            danger
            block
            onClick={handleLogout}
          >
            Logout
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Profile;
