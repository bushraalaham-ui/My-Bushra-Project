import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLogin } from "./useLogin";
import { useOtp } from "./useOtp";
import { useForgotPassword } from "./useForgotPassword";
import { useResetPassword } from "./useResetPassword";
import { STEPS } from "../../shared/constants/authSteps";

export function useAuth() {
  const navigate = useNavigate();
  const [step, setStep] = useState(STEPS.LOGIN);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);

  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [resending, setResending] = useState(false);

  const hasSentToken = useRef(false);
  const fcmToken = sessionStorage.getItem("guest_fcm_token");

  // timer
  useEffect(() => {
    let interval;

    if ((step === STEPS.OTP || step === STEPS.RESET_OTP) && timer > 0 && !canResend) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    } else if (timer === 0) {
      setCanResend(true);
    }

    return () => clearInterval(interval);
  }, [step, timer, canResend]);

  
  const login = useLogin({ setStep, setTimer, setCanResend });
  const otpHook = useOtp({
    otp,
    setOtp,
    inputRefs,
    email,
    fcmToken,
    navigate,
    hasSentToken,
    setTimer,
    setCanResend,
    setResending
  });

  const forgot = useForgotPassword({ setStep, setTimer, setCanResend });

  const reset = useResetPassword({ email, otp, setStep });

  return {
    step,
    setStep,

    email,
    setEmail,

    password,
    setPassword,

    otp,
    setOtp,

    inputRefs,

    timer,
    canResend,
    resending,
    setShowPassword,
    showPassword,

    ...login,
    ...otpHook,
    ...forgot,
    ...reset
  };
}