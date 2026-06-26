import { Form, Input, Button, Card, Typography } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { login as loginApi } from '../../api/queries/userLogin'
import { useAuth } from '../../auth/authcontext';

const { Title } = Typography;

const Login = () => {
  const navigate = useNavigate();
const { setAccessToken } = useAuth();
  const handleFinish = async (values: { email: string; password: string }) => {
    try {
      console.log('Login Data:', values);
      const data = await loginApi(values);
      // `loginApi` already stores token in localStorage (see API helper)
      // Use the token value returned directly from the response body.
      const token = data.accessToken ?? data.access_token ?? data.token;
      setAccessToken(token ?? null);
      navigate('/profile'); // Redirect to profile page after login
    } catch (error) {
      console.error('Login failed', error);
    }
  }

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#f0f2f5',
      }}
    >
      <Card
        style={{
          width: 400,
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        }}
      >
        <Title level={3} style={{ textAlign: 'center' }}>
          Login
        </Title>

        <Form
          name="login"
          layout="vertical"
          onFinish={handleFinish}
        >
          <Form.Item
            label="Email"
            name="email"
            rules={[
              {
                required: true,
                message: 'Please enter your email',
              },
              {
                type: 'email',
                message: 'Please enter a valid email',
              },
            ]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="Enter email"
            />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[
              {
                required: true,
                message: 'Please enter your password',
              },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Enter password"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
            >
              Login
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
