
// Reigster logic
import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { authApi } from '../../api/authApi';
import { toast } from 'react-hot-toast';
import { getErrorMessage } from '../../shared/utils/getErrorMessage';
export function useRegister() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    gender: '',
    phone: '',
    role: 'doctor',

    specialization: '',
    license_number: '',
    years_of_experience: '',
    department: '',
    bio: '',

    hire_date: '',
    work_shift: 'morning',

    profile_image: null
  });

  const registerMutation = useMutation({
    mutationFn: authApi.register,
    onSuccess: () => {
  toast.success("تم إرسال طلب الانضمام بنجاح");

  setTimeout(() => {
    setIsSubmitted(true);
  }, 300);
},
    onError: (error) => {
      const msg = getErrorMessage(error, "فشل إرسال طلب التسجيل");
      toast.error(msg);
    }
  });

  const appendIfExists = (data, key, value) => {
    if (value !== null && value !== '') {
      data.append(key, value);
    }
  };

  const buildFormData = () => {
    const data = new FormData();

    appendIfExists(data, "name", formData.name);
    appendIfExists(data, "email", formData.email);
    appendIfExists(data, "password", formData.password);
    appendIfExists(data, "password_confirmation", formData.password_confirmation);
    appendIfExists(data, "gender", formData.gender);
    appendIfExists(data, "phone", formData.phone);
    appendIfExists(data, "role", formData.role);

    if (formData.role === "doctor") {
      appendIfExists(data, "specialization", formData.specialization);
      appendIfExists(data, "license_number", formData.license_number);
      appendIfExists(data, "years_of_experience", formData.years_of_experience);
      appendIfExists(data, "department", formData.department);
      appendIfExists(data, "bio", formData.bio);
    }

    if (formData.role !== "doctor") {
      appendIfExists(data, "hire_date", formData.hire_date);
      appendIfExists(data, "work_shift", formData.work_shift);
    }

    if (formData.profile_image) {
      data.append("profile_image", formData.profile_image);
    }
     
    if (formData.password !== formData.password_confirmation) {
  toast.error("كلمتا المرور غير متطابقتين");
  return null;
  }
    const fcmToken = sessionStorage.getItem("guest_fcm_token");
    if (!fcmToken) {
      toast.error("يرجى تفعيل الإشعارات أولاً");
      return null;
    }

    data.append("fcm_token", fcmToken);

    return data;
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => prev - 1);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (currentStep < 3) {
      nextStep();
      return;
    }

    if (!formData.name || !formData.email || !formData.password) {
      toast.error("يرجى تعبئة جميع الحقول الأساسية");
      return;
    }

    if (!formData.gender) {
      toast.error("يرجى اختيار الجنس");
      return;
    }

    const data = buildFormData();
    if (!data) return;

    registerMutation.mutate(data);
  };

  return {
    formData,
    setFormData,
    currentStep,
    isSubmitted,
    registerMutation,
    handleChange,
    handleSubmit,
    prevStep
  };
}


