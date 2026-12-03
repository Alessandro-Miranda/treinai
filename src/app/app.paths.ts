export const APP_PATHS = {
  home: '',
  signIn: 'login',
  signUp: 'cadastro',
  coach: {
    base: '/professor',
    painel: '/professor/painel',
    dashboard: '/professor/painel/dashboard',
    alunos: '/professor/painel/alunos',
  },
  athlete: {
    base: '/aluno',
    painel: '/aluno/painel',
    dashboard: '/aluno/painel/dashboard',
  },
} as const;
