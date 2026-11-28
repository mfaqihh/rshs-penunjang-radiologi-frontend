import { NAV_ITEMS } from "~/config/navigation";

/** Menu sidebar yang boleh dilihat oleh peran pengguna yang sedang masuk. */
export const useNavigation = () => {
  const { user } = useAuth();

  const items = computed(() => {
    const role = user.value?.role;
    if (!role) return [];
    return NAV_ITEMS.filter((item) => item.roles.includes(role));
  });

  return { items };
};
