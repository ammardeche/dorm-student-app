/** POST /api/auth/student-login */
export interface StudentLoginRequest {
  studentNumber: string;
  password: string;
}

export interface StudentLoginResponse {
  token: string;
  fullName: string;
  studentNumber: string;
  studentId: number;
  role: string;
}

/** POST /api/app/MyProfile/change-password */
export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

/** POST /api/auth/forgot-password  (login = the student number) */
export interface ForgotPasswordRequest {
  login: string;
}

/** POST /api/auth/reset-password */
export interface ResetPasswordRequest {
  login: string;
  token: string;
  newPassword: string;
}
