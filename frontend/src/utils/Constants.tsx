export const CONSTANTS = {
  welcome: "Welcome to QT Software",
  appTitle: "A platform by QT Software",
  test: "Full stack Test",
  enterCode: "Enter your login credentials to continue",
  login: "Login",
  isLogging: "Logging in...",
  logout: "Logout",
};

export const timeRangeOptions = [
    { value: 'Last 30 Days', label: 'MONTHLY', viewMode: 'MONTHLY' },
    { value: 'Last 90 Days', label: 'QUARTERLY', viewMode: 'QUARTERLY' },
    { value: 'This Year', label: 'YEARLY', viewMode: 'YEARLY' },
];

export const CHART_COLORS = {
    issued: '#3A4561',
    completed: '#88C273',
    cancelled: '#E6C767',
    failed: '#A94442',
    border: '#E5E7EB',
    text: {
        secondary: '#6B7280',
        tertiary: '#9CA3AF',
    },
};

export const CATEGORY_CONFIG = [
    { dataKey: 'Issued', fill: CHART_COLORS.issued },
    { dataKey: 'Reserved', fill: CHART_COLORS.completed },
    { dataKey: 'Cancelled', fill: CHART_COLORS.cancelled },
    { dataKey: 'Failed', fill: CHART_COLORS.failed },
];

export const userRoles:{ id: string, roleTitle: string }[] = [
    { id: 'admin', roleTitle: 'Administrator' },
    { id: 'user', roleTitle: 'User' },
    { id: 'viewer', roleTitle: 'Viewer' },
];