import type { IsoDateString } from './common.model';
import type { InvitationStatus } from './enums.model';

/** GET /api/app/MyInvitation */
export interface MyInvitation {
  id: number;
  invitationMonth: number;
  invitationYear: number;
  invitationDate: IsoDateString;
  status: InvitationStatus;
  reservationId: number | null;
  guestName: string;
  /** Already masked by the server, like "*****45". Never try to unmask it. */
  guestDocument: string;
}

/** GET /api/app/MyInvitation/can-invite */
export interface CanInvite {
  canInvite: boolean;
  message: string;
}

/** POST /api/app/MyInvitation/create */
export interface CreateInvitationRequest {
  guestFullName: string;
  guestDocumentNumber: string;
  documentType: DocumentType;
}
