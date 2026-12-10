/*
 * The backend sends enums as STRINGS (JsonStringEnumConverter), so we use string unions.
 * Keep the spelling exactly the same as the C# enum names.
 */

export type PaymentStatus = 'Pending' | 'Paid' | 'Overdue';
export type PaymentMethod = 'Cash' | 'BankTransfer' | 'Card';

export type ReservationType = 'StudentStay' | 'GuestStay' | 'InvitationStay';
export type ReservationStatus = 'Active' | 'CheckedOut' | 'Cancelled';

export type InvitationStatus = 'Pending' | 'Used' | 'Expired';
export type DocumentType =
  | 'Passport'
  | 'DriverLicense'
  | 'NationalIdCard'
  | 'ResidencePermit'
  | 'StudentIdCard'
  | 'Other';

export type NotificationType =
  | 'GeneralAnnouncement'
  | 'PaymentReminder'
  | 'CheckInReminder'
  | 'LeaveConfirmation'
  | 'PaymentDueToday'
  | 'OverduePayment'
  | 'StudentLeavingSoon';

export type ReportStatus = 'Open' | 'InProgress' | 'Resolved';
