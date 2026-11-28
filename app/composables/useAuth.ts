import { useAuthStore } from "~/stores/auth";

export const useAuth = () => {
  const store = useAuthStore();
  const { user, isAuthenticated } = storeToRefs(store);

  async function logout() {
    store.logout();
    await navigateTo("/login");
  }

  return {
    user,
    isAuthenticated,
    login: store.login,
    logout,
  };
};
