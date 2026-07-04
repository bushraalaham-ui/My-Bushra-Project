import { useMutation } from "@tanstack/react-query";
import { authApi } from "../../api/authApi";
import { toast } from "react-hot-toast";
import { STEPS } from "../../shared/constants/authSteps";
import { getErrorMessage } from "../../shared/utils/getErrorMessage";

export function useForgotPassword({ setStep, setTimer, setCanResend }) {

  const forgotMutation = useMutation({
    mutationFn: authApi.forgotPassword,
    onSuccess: () => {
      setStep(STEPS.RESET_OTP);
      setTimer(60);
      setCanResend(false);
      toast.success("تم إرسال رمز إعادة التعيين");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "تعذر إرسال الرمز، تحقق من البريد"));
    }
  });

  const handleForgotPassword = (email) => {
    if (!email) {
      toast.error("ادخل البريد الإلكتروني");
      return;
    }

    forgotMutation.mutate(email);
  };

  return {
    handleForgotPassword,
    forgotLoading: forgotMutation.isPending
  };
}