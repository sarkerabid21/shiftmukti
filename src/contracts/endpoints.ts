export const API_ENDPOINTS = {
  employee: {
    dashboard: "/api/employee/dashboard",
    profile: "/api/employee/profile",
    schedule: "/api/employee/schedule",
    leaves: "/api/employee/leaves",

    leaveDetails: (id: string) =>
      `/api/employee/leaves/${encodeURIComponent(id)}`,

    availability: "/api/employee/availability",
    invitations: "/api/employee/invitations",

    respondInvitation: (id: string) =>
      `/api/employee/invitations/${encodeURIComponent(id)}/respond`,

    benefits: "/api/employee/benefits",
    history: "/api/employee/history",
    notifications: "/api/employee/notifications",
  },

  manager: {
    dashboard: "/api/manager/dashboard",
    team: "/api/manager/team",
    duties: "/api/manager/duties",
    roster: "/api/manager/roster",
    leaves: "/api/manager/leaves",

    leaveDetails: (id: string) =>
      `/api/manager/leaves/${encodeURIComponent(id)}`,

    coverageDetails: (id: string) =>
      `/api/manager/coverage/${encodeURIComponent(id)}`,

    gaps: "/api/manager/gaps",

    resolveGap: (id: string) =>
      `/api/manager/gaps/${encodeURIComponent(id)}/resolve`,

    approvals: "/api/manager/approvals",
    completions: "/api/manager/completions",
    analytics: "/api/manager/analytics",
  },

  optimizer: {
    match: "/api/optimizer/match",
    generate: "/api/optimizer/generate",
    rematch: "/api/optimizer/rematch",
    redistribute: "/api/optimizer/redistribute",
    domino: "/api/optimizer/domino",
    reschedule: "/api/optimizer/reschedule",
    validate: "/api/optimizer/validate",

    planDetails: (id: string) =>
      `/api/optimizer/plans/${encodeURIComponent(id)}`,
  },
} as const;