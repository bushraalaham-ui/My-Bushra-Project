export const ROLE_ROUTES = {
  super_doctor: "/super-dashboard",
  admin: "/super-dashboard",
  doctor: "/doctor-dashboard",
  secretary: "/secretary-dashboard",
};

export const getRouteByRole = (role) => {
  return ROLE_ROUTES[role] || "/dashboard";
};


export const ACCOUNT_TABS = {
  PENDING: "pending",
  ACCEPTED: "accepted",
  REJECTED: "rejected",
  SUPER: "super",
};

export const ROLES = {
  DOCTOR: "doctor",
  SECRETARY: "secretary",
  SUPER_DOCTOR: "super_doctor",
};