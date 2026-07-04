export const getErrorMessage = (error, fallback = "حدث خطأ") => {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    fallback
  );
};