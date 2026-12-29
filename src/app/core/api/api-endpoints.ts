/*
 * All student-app URLs in ONE place (relative, without the base URL).
 * The base URL comes from environment.ts and is added by the API service.
 */
const APP = '/api/app';

export const API_ENDPOINTS = {
  auth: {
    studentLogin: '/api/auth/student-login',
    forgotPassword: '/api/auth/forgot-password',
    resetPassword: '/api/auth/reset-password',
  },
  payments: {
    list: `${APP}/MyPayment/my-payments`,
    detail: (id: number) => `${APP}/MyPayment/${String(id)}`,
    pending: `${APP}/MyPayment/pending`,
    summary: `${APP}/MyPayment/summary`,
  },
  reservations: {
    active: `${APP}/MyReservation/active`,
    history: `${APP}/MyReservation/history`,
  },
  invitations: {
    list: `${APP}/MyInvitation`,
    canInvite: `${APP}/MyInvitation/can-invite`,
    create: `${APP}/MyInvitation/create`,
  },
  notifications: {
    list: `${APP}/MyNotifications`,
    unreadCount: `${APP}/MyNotifications/unread-count`,
    markRead: (id: number) => `${APP}/MyNotifications/mark-read/${id}`,
    markAllRead: `${APP}/MyNotifications/mark-all-read`,
  },
  profile: {
    me: `${APP}/MyProfile/my-profile`,
    changePassword: `${APP}/MyProfile/change-password`,
  },
  problemReports: {
    create: `${APP}/MyProblemReport/create`,
    mine: `${APP}/MyProblemReport/my-reports`,
    byId: (id: number) => `${APP}/MyProblemReport/${id}`,
    uploadImage: (id: number) => `${APP}/MyProblemReport/${id}/image`,
  },
} as const;
