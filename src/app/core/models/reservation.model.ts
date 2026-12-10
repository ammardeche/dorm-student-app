import type { IsoDateString } from './common.model';
import type {
  DocumentType,
  InvitationStatus,
  PaymentStatus,
  ReservationStatus,
  ReservationType,
} from './enums.model';

export interface Reservation {
  id: number;
  type: ReservationType;
  status: ReservationStatus;
  checkIn: IsoDateString;
  checkOut: IsoDateString | null;
  rateSnapshot: number;
  totalAmount: number;
  room: ReservationRoom | null;
  /** Only one of student / guest / invitation is set, depending on `type`. */
  student: ReservationStudent | null;
  guest: ReservationGuest | null;
  invitation: ReservationInvitation | null;
  payments: ReservationPayment[];
}

export interface ReservationRoom {
  id: number;
  roomNumber: number | null;
  floorNumber: number;
}

export interface ReservationStudent {
  id: number;
  fullName: string;
  studentNumber: string;
}

export interface ReservationGuest {
  id: number;
  fullName: string;
  documentNumber: string;
  guestDocumentType: DocumentType;
}

export interface ReservationInvitation {
  id: number;
  invitationMonth: number;
  invitationYear: number;
  status: InvitationStatus;
}

export interface ReservationPayment {
  id: number;
  amount: number;
  receiptNumber: string;
  status: PaymentStatus;
  paymentMonth: number;
  paymentYear: number;
  dueDate: IsoDateString;
}
