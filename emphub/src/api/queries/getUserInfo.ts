import axiosInstance from '../axiosInstance.js';

export const getUsers = async () => {
  const res = await axiosInstance.get('/users');
  console.log("get data", res.data)
  return res.data;
};
