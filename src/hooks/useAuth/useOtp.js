import { useMutation } from "@tanstack/react-query";
import { authApi } from "../../api/authApi";
import { toast } from "react-hot-toast";
import { sendTokenToBackend } from "../../NotificationsManager";
import { getErrorMessage } from "../../shared/utils/getErrorMessage";
import { getRouteByRole } from "../../shared/constants/roleRoutes";
import { setAuthData } from "../../shared/utils/authStorage";
export function useOtp({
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
}) {

  const verifyMutation = useMutation({
    mutationFn: authApi.verifyOtp,
    onSuccess: (res) => {
      const responseData = res?.data?.data || res?.data; 
      const token = responseData?.token;
      const user = responseData?.user;

      if (token && user) {
        setAuthData({ user, token });

        if (!hasSentToken.current) {
          sendTokenToBackend(token);
          hasSentToken.current = true;
        }

    const targetRoute = getRouteByRole(user.role);
    toast.success("تم تسجيل الدخول بنجاح");
    navigate(targetRoute, { replace: true });
      } else {
        console.error("Token or User not found in response", responseData);
        toast.error("حدث خطأ في قراءة بيانات الدخول");
      }
      },
    onError: (error) => {
      toast.error(getErrorMessage(error, "رمز التحقق غير صحيح أو منتهي"));
      setOtp(new Array(6).fill(""));
      inputRefs.current[0]?.focus();
    }
  });

  const handleFinalSubmit = () => {
    const code = otp.join("");
    if (code.length < 6) {
      toast.error("يرجى ادخال الرمز كاملاً");
      return;
    }
    if (!fcmToken) {
      toast.error("يرجى تفعيل الإشعارات أولاً");
      return;
    }

    verifyMutation.mutate({
      email,
      code,
      fcm_token: fcmToken
    });
    console.log("Verifying OTP with data:", { email, code, fcm_token: fcmToken });
  };

  const handleResendCode = async () => {
    if (!email) return toast.error("البريد الإلكتروني مفقود");

    setResending(true);
    try {
      await authApi.resendOtp(email);
      setTimer(60);
      setCanResend(false);
      setOtp(['', '', '', '', '', '']);
      toast.success("تم إعادة إرسال الرمز");
    } finally {
      setResending(false);
    }
  };

  const handleOtpChange = (value, index) => {
    if (value !== "" && !/^\d+$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) inputRefs.current[index + 1]?.focus();

    if (newOtp.every(d => d !== "")) {
      setTimeout(() => handleFinalSubmit(), 100);
    }
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return {
    handleFinalSubmit,
    handleResendCode,
    handleOtpChange,
    handleOtpKeyDown,
    otpLoading: verifyMutation.isPending
  };
}