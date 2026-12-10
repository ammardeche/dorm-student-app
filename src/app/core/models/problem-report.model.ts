import type { IsoDateString } from './common.model';
import type { ReportStatus } from './enums.model';

/** The same limits as the backend (DTO, service and database). One decision, one place. */
export const PROBLEM_REPORT_LIMITS = {
  titleMax: 150,
  descriptionMax: 2000,
} as const;

/** POST /api/app/MyProblemReport/create */
export interface CreateProblemReportRequest {
  title: string;
  description: string;
}

/** GET /api/app/MyProblemReport/my-reports and /{id} */
export interface ProblemReport {
  id: number;
  title: string;
  description: string;
  status: ReportStatus;
  imagePath: string | null;
  /** Relative, like "/uploads/reports/abc.png". Put the API base URL before it. */
  imageUrl: string | null;
  createdAt: IsoDateString;
  updatedAt: IsoDateString | null;
  studentId: number;
  studentName: string | null;
}
