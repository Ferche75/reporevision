export const validarSesion = () => {
  const token = localStorage.getItem('authToken');
  const onboarding = localStorage.getItem('onboardingCompletado');
  return token && onboarding === 'true';
};
