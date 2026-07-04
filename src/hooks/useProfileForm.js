import { useState, useEffect } from 'react';

export function useProfileForm(user) {
  const [formData, setFormData] = useState({
    gender: 'male',
    phone: '',
    hire_date: '',
    work_shift: 'morning',
    specialization: '',
    years_of_experience: '',
    bio: '',
    department: ''
  });
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

useEffect(() => {
  if (!user) return;

  const newData = {
    gender: user.gender || 'male',
    phone: user.phone || '',
    hire_date: user.hire_date || '',
    work_shift: user.work_shift || 'morning',
    specialization: user.specialization || '',
    years_of_experience: user.years_of_experience || '',
    bio: user.bio || '',
    department: user.department || ''
  };

  setFormData(prev => {
    const isSame =
      prev.gender === newData.gender &&
      prev.phone === newData.phone &&
      prev.hire_date === newData.hire_date &&
      prev.work_shift === newData.work_shift &&
      prev.specialization === newData.specialization &&
      prev.years_of_experience === newData.years_of_experience &&
      prev.bio === newData.bio &&
      prev.department === newData.department;

    if (isSame) return prev; // 🚫 منع loop
    return newData;
  });

}, [user]);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleImageChange = (file) => {
    setSelectedImage(file);
    setPreviewImage(URL.createObjectURL(file));
  };

  const resetForm = () => {
    setSelectedImage(null);
    setPreviewImage(null);
  };

  const buildPayload = (role) => {
    const form = new FormData();

    form.append('gender', formData.gender);
    form.append('phone', formData.phone);

    if (selectedImage) {
      form.append('profile_image', selectedImage);
    }

    if (role === 'secretary') {
      form.append('hire_date', formData.hire_date);
      form.append('work_shift', formData.work_shift);
    }

    if (role === 'doctor' || role === 'super_doctor') {
      form.append('specialization', formData.specialization);
      form.append('years_of_experience', Number(formData.years_of_experience));
      form.append('bio', formData.bio);
      form.append('department', formData.department);
    }

    return form;
  };

  return {
    formData,
    handleChange,
    handleImageChange,
    previewImage,
    selectedImage,
    buildPayload,
    resetForm
  };
}