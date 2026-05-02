import React, { useState } from "react";
import ButtonCustom from "../../components/custom/button";
import { sendOTP, resetPassword } from "../../api/auth";
import { message } from "antd";

interface ForgotPasswordProps {
  onBackToLogin?: () => void;
}

const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onBackToLogin }) => {
  const [gmail, setGmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);

  const handleSendOTP = async () => {
    if (!gmail) {
      message.warning("Vui lòng nhập Gmail trước");
      return;
    }

    const gmailRegex = /^[^\s@]+@gmail\.com$/;
    if (!gmailRegex.test(gmail)) {
      message.warning("Vui lòng nhập đúng định dạng Gmail (example@gmail.com)");
      return;
    }

    try {
      setOtpLoading(true);
      await sendOTP(gmail);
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

  const handleResetPassword = async () => {
    if (!gmail || !newPassword || !confirmPassword) {
      message.warning("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    const gmailRegex = /^[^\s@]+@gmail\.com$/;
    if (!gmailRegex.test(gmail)) {
      message.warning("Vui lòng nhập đúng định dạng Gmail (example@gmail.com)");
      return;
    }

    if (newPassword !== confirmPassword) {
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

      // ✅ Gọi thẳng reset, backend tự verify OTP
      await resetPassword({ gmail, otp, newPassword });

      message.success("Đổi mật khẩu thành công, vui lòng đăng nhập lại");
      onBackToLogin?.();
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data ||
        "Đổi mật khẩu thất bại";

      if (errorMessage.includes("OTP") || errorMessage.includes("otp")) {
        message.warning("OTP sai hoặc hết hạn, vui lòng thử lại");
        setOtp("");
      } else {
        message.warning(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      if (otpSent) {
        handleResetPassword();
      } else {
        handleSendOTP();
      }
    }
  };

  return (
    <div className="auth auth--forgot-password">
      <h2 className="auth__title">FORGOT PASSWORD</h2>

      <div className="auth__field">
        <input
          type="email"
          placeholder="Email"
          value={gmail}
          onChange={(e) => setGmail(e.target.value)}
        />
      </div>

      <div className="auth__field">
        <input
          type="password"
          placeholder="New password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
      </div>

      <div className="auth__field">
        <input
          type="password"
          placeholder="Confirm new password"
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
        onClick={handleResetPassword}
        onKeyDown={handleKeyDown}
        disabled={loading}
      >
        {loading ? "Loading..." : "Reset password"}
      </button>

      <div className="auth__footer">
        <span>Remember your password?</span>
        <span className="auth__link" onClick={onBackToLogin}>
          Login
        </span>
      </div>
    </div>
  );
};

export default ForgotPassword;
