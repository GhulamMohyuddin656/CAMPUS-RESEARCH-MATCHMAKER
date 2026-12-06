// Validation rules written in Section 4.1 / 4.2 of the Word report.
export const MSG = {
  email: 'Enter a valid university email, e.g. name@university.edu.pk.',
  name: 'Enter your full name.',
  password: 'Use at least 8 characters.',
  mismatch: 'Password does not match',
  offline: 'No internet. Check your connection and try again.',
  pdf: 'Only PDF files up to 5 MB are allowed.',
  skills: 'Select at least one skill to continue.',
  savedOffline: 'No internet. Your application is saved and will be sent when you are back online.',
};

export const isUniversityEmail = (v) => /^[^\s@]+@[^\s@]+\.edu\.pk$/i.test(v.trim());
export const isFullName = (v) => (v.match(/\p{L}/gu) || []).length >= 3;
export const isPassword = (v) => v.length >= 8;
export const isPdf = (file) =>
  file.type === 'application/pdf' && file.size <= 5 * 1024 * 1024;
export const formatSize = (bytes) =>
  bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
