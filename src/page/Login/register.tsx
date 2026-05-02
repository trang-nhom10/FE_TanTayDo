import React, { useState } from "react";
import ButtonCustom from "../../components/custom/button";
import { authRegister, sendOTP, verifyOTP } from "../../api/auth";
import { message } from "antd";

interface RegisterProps {
  onRegisterSuccess: () => void;
  onBackToLogin?: () => void;
}

const Register: React.FC<RegisterProps> = ({
  onRegisterSuccess,
  onBackToLogin,
}) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);

  const handleSendOTP = async () => {
    if (!username) {
      message.warning("Vui lòng nhập Gmail trước");
      return;
    }

    try {
      setOtpLoading(true);
      await sendOTP(username);
      message.success("OTP đã được gửi đến email của bạn");
      setOtpSent(true);
      setResendCountdown(60);

      const timer = setInterval(() => {
        setResendCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (error: any) {
      message.error(error?.response?.data?.message || "Gửi OTP thất bại");
    } finally {
      setOtpLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!username || !password || !confirmPassword) {
      message.warning("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    if (password !== confirmPassword) {
      message.warning("Mật khẩu không khớp");
      return;
    }

    // ✅ Check OTP
    if (!otp) {
      message.warning("Vui lòng nhập OTP");
      return;
    }

    if (otp.length < 6) {
      message.warning("OTP không đủ 6 số");
      return;
    }

    try {
      setLoading(true);

      const body = {
        gmail: username,
        password: password,
        otp: otp,
      };

      await authRegister(body);
      message.success("Đăng kí thành công");
      onRegisterSuccess();
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data ||
        "Đăng ký thất bại";

      if (errorMessage.includes("OTP") || errorMessage.includes("otp")) {
        message.warning("OTP sai hoặc hết hạn, vui lòng thử lại");
        setOtp(""); // ✅ Xóa OTP cũ để nhập lại
        setOtpSent(true); // ✅ Giữ trạng thái để ô OTP vẫn hiện
      } else {
        message.warning(errorMessage);
      }
    } finally {
      setLoading(false); // ✅ Luôn tắt loading
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      if (otpSent) {
        handleRegister();
      } else {
        handleSendOTP();
      }
    }
  };

  return (
    <div className="auth auth--register">
      <h2 className="auth__title">SIGN UP</h2>
      <div className="auth__field">
        <input
          type="gmail"
          placeholder="Email"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>
      <div className="auth__field">
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <div className="auth__field">
        <input
          type="password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{
            flex: 1,
            padding: "8px 12px",
            border: "1px solid #ddd",
            borderRadius: "4px",
            fontSize: "14px",
          }}
        />
        <button
          className={`btnCustom auth__btn otp-btn ${otpLoading || resendCountdown > 0 ? "btnCustom--disabled" : ""}`}
          onClick={handleSendOTP}
          disabled={otpLoading || resendCountdown > 0}
          style={{ padding: "8px 16px", fontSize: "14px" }}
        >
          {resendCountdown > 0 ? `Resend (${resendCountdown}s)` : "Send OTP"}
        </button>
      </div>

      <button
        className={`btnCustom auth__btn ${loading ? "btnCustom--disabled" : ""}`}
        onClick={handleRegister}
        onKeyDown={handleKeyDown}
        disabled={loading}
      >
        {loading ? "Loading..." : "Complete"}
      </button>

      <div className="auth__footer">
        <span>Already have an account?</span>
        <span className="auth__link" onClick={onBackToLogin}>
          Login
        </span>
      </div>
    </div>
  );
};

export default Register;
