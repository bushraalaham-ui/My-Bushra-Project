import { useMutation } from "@tanstack/react-query";
import { authApi } from "../../api/authApi";
import { toast } from "react-hot-toast";
import { STEPS } from "../../shared/constants/authSteps";
import { getErrorMessage } from "../../shared/utils/getErrorMessage";
export function useResetPassword({ email, otp, setStep }) {

  const resetMutation = useMutation({
    mutationFn: authApi.resetPassword,
        onSuccess: (res) => {
          const responseData = res?.data || res;
          if (responseData.success === true) {
            toast.success("تم تغيير كلمة المرور بنجاح");
            setStep(STEPS.LOGIN);
          } else {
            toast.error(responseData.error || "لا يمكن استخدام كلمة المرور القديمة");
          }
        },
        onError: (error) => {
        toast.error(getErrorMessage(error, "فشل تغيير كلمة المرور"));

        }
      });

  const handleResetPassword = (password, confirmPassword) => {
    const code = otp.join("");

    if (code.length < 6) {
      toast.error("رمز غير مكتمل");
      return;
    }

    resetMutation.mutate({
      email,
      code,
      password,
      password_confirmation: confirmPassword
    });
  };

  return {
    handleResetPassword,
    resetLoading: resetMutation.isPending
  };
}