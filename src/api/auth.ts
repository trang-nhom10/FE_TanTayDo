import axiosInstance from "./axios";

export const authLogin = async (body: any) => {
  const res = await axiosInstance.post(`/auth/login`, body);
  return res.data;
};

export const authRegister = async (body: any) => {
  const res = await axiosInstance.post(`/auth/register`, body);
  return res.data;
};

export const sendOTP = async (gmail: string) => {
  const res = await axiosInstance.post(`/otp/send?gmail=${gmail}`);
  return res.data;
};

export const verifyOTP = async (body: { gmail: string; otp: string }) => {
  const res = await axiosInstance.post(`/otp/verify`, body);
  return res.data;
};

export const resetPassword = async (body: {
  gmail: string;
  otp: string;
  newPassword: string;
}) => {
  const res = await axiosInstance.post(`/auth/forgot-password/reset`, body);
  return res.data;
};

export const changePassword = async (body: {
  currentPassword: string;
  newPassword: string;
}) => {
  const res = await axiosInstance.post(`/auth/change-password`, body);
  return res.data;
};
