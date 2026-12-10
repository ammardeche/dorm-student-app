import type { IsoDateString } from './common.model';
import type { PaymentStatus } from './enums.model';

/** GET /api/app/MyProfile/my-profile */
export interface StudentProfile {
  id: number;
  firstName: string;
  lastName: string;
  studentNumber: string;
  email: string | null;
  phoneNumber: string | null;
  enrollmentDate: IsoDateString;
  departureDate: IsoDateString | null;
  isActive: boolean;
  room: ProfileRoom | null;
  payments: ProfilePayment[];
}

export interface ProfileRoom {
  id: number;
  roomNumber: number;
  floorNumber: number;
}

export interface ProfilePayment {
  id: number;
  amount: number;
  /** Looks like "12/2026" (month/year). */
  paidMonth: string;
  status: PaymentStatus;
  dueDate: IsoDateString;
  paymentDate: IsoDateString;
}
