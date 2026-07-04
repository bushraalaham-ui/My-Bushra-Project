import { useMutation } from "@tanstack/react-query";
import { authApi } from "../../api/authApi";
import { toast } from "react-hot-toast";
import { STEPS } from "../../shared/constants/authSteps";
import { getErrorMessage } from "../../shared/utils/getErrorMessage";
export function useLogin({ setStep, setTimer, setCanResend }) {
  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (res) => {
      const responseData = res?.data || res;
      if (responseData.success === false) {
        toast.error(responseData.error || "فشل تسجيل الدخول");
        return;
      }

      setStep(STEPS.OTP);
      setTimer(60);
      setCanResend(false);
      toast.success("تم إرسال رمز التحقق");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "البريد أو كلمة المرور غير صحيحة"));
      
    }
    
  });

  const handleLoginSubmit = (e, { email, password, fcmToken }) => {
    if (e) e.preventDefault();
    
    console.log("Data being sent:", { email, password, fcmToken });
    if (!fcmToken) {
      toast.error("يرجى تفعيل الإشعارات أولاً");
      return;
    }

    loginMutation.mutate({
      email,
      password,
      fcm_token: fcmToken
    });
  };

  return {
    handleLoginSubmit,
    loginLoading: loginMutation.isPending
  };
}