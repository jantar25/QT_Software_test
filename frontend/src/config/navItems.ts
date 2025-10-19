import { ROUTES } from "./routes";

type NavItem = {
  label: string;
  path: string;
  icon: string;
  section?: string;
};

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    path: ROUTES.DASHBOARD,
    icon: "th-large",
  },
  {
    label: "Create User",
    path: ROUTES.CREATE_USER,
    icon: "user",
    section: "User Management",
  },
  {
    label: "Users List",
    path: ROUTES.USERS,
    icon: "users",
    section: "User Management",
  },

];