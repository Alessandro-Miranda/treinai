export const APP_PATHS = {
  home: '',
  signIn: 'login',
  signUp: 'cadastro',
  coach: {
    base: '/professor',
    painel: '/professor/painel',
    dashboard: '/professor/painel/dashboard',
  },
  athlete: {
    base: '/aluno',
    painel: '/aluno/painel',
    dashboard: '/aluno/painel/dashboard',
  },
} as const;
