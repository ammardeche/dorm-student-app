import type { IsoDateString, PageQuery } from './common.model';
import type { PaymentMethod, PaymentStatus, ReservationType } from './enums.model';

export interface Payment {
  id: number;
  amount: number;
  receiptNumber: string;
  paymentDate: IsoDateString;
  dueDate: IsoDateString;
  status: PaymentStatus;
  method: PaymentMethod | null;
  note: string | null;
  createdAt: IsoDateString;
  updatedAt: IsoDateString | null;
  paymentMonth: number;
  paymentYear: number;
  daysLate: number;
  receivedBy: PaymentReceivedBy | null;
  reservation: PaymentReservation | null;
}

export interface PaymentReceivedBy {
  id: string;
  fullName: string;
}

export interface PaymentReservation {
  id: number;
  type: ReservationType;
  studentName: string | null;
  studentNumber: string | null;
  guestName: string | null;
}

/** GET /api/app/MyPayment/summary */
export interface PaymentSummary {
  totalPaid: number;
  totalPending: number;
  pendingCount: number;
  overdueCount: number;
  paidCount: number;
  totalOverdue: number;
  totalExpected: number;
  remainingBalance: number;
}

/** GET /api/app/MyPayment/my-payments?status=&pageIndex=&pageSize= */
export interface PaymentsQuery extends PageQuery {
  status?: PaymentStatus;
}
