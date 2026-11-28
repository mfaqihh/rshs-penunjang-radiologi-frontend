import type { NavItem } from "~/types/navigation";

/**
 * Daftar menu sidebar. Untuk menambah halaman: tambahkan satu baris di sini
 * dan hapus `disabled` begitu halamannya ada di `pages/`.
 */
export const NAV_ITEMS: readonly NavItem[] = [
  {
    label: "Dashboard",
    to: "/dashboard",
    icon: "pi pi-home",
    roles: ["admin", "radiografer", "radiolog"],
  },
  {
    label: "Pendaftaran pasien",
    to: "/pasien",
    icon: "pi pi-user-plus",
    roles: ["admin", "radiografer"],
    // disabled: true,
  },
  // {
  //   label: "Order pemeriksaan",
  //   to: "/order",
  //   icon: "pi pi-clipboard",
  //   roles: ["admin", "radiografer"],
  //   disabled: true,
  // },
  // {
  //   label: "Worklist",
  //   to: "/worklist",
  //   icon: "pi pi-list",
  //   roles: ["admin", "radiografer", "radiolog"],
  //   disabled: true,
  // },
  // {
  //   label: "Hasil dan expertise",
  //   to: "/hasil",
  //   icon: "pi pi-file-edit",
  //   roles: ["admin", "radiolog"],
  //   disabled: true,
  // },
  // {
  //   label: "Laporan",
  //   to: "/laporan",
  //   icon: "pi pi-chart-bar",
  //   roles: ["admin"],
  //   disabled: true,
  // },
  // {
  //   label: "Pengguna",
  //   to: "/pengguna",
  //   icon: "pi pi-users",
  //   roles: ["admin"],
  //   disabled: true,
  // },
];
