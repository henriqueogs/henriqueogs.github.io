const mockUser = {
  id: 'user-1',
  email: 'demo@yomei.app',
  full_name: 'Usuário Demo',
  role: 'admin',
  created_date: new Date().toISOString(),
};

export const User = {
  async me() {
    return mockUser;
  },
  async logout() {
    return true;
  },
};
