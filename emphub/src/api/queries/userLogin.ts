import axiosInstance from '../axiosInstance';

export const login = async (data: { email: string; password: string }) => {
  const res = await axiosInstance.post('/auth/login', data, {
    withCredentials: true,
  });

  // localStorage.setItem('token', res.data.access_token);
  // localStorage.setItem('refreshToken', res.data.refreshToken);

  return res.data;
};