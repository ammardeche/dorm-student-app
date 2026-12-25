/** A date from the API, like "2026-12-15T00:00:00Z". In JSON it is a string, not a Date. */
export type IsoDateString = string;

/**
 * Every successful call returns this shape (backend class `Response<T>`).
 * Rule: decide success or failure by the HTTP status code, not by this body.
 */
export interface ApiResponse<T> {
  success: boolean;
  exception: unknown | null;
  payload: T | null;
  pagination: Pagination | null;
}

/** Paging info, sent next to lists. */
export interface Pagination {
  pageSize: number;
  pageIndex: number;
  totalCount: number;
}

/** A page of items with its paging info. Our services return this for every paged list. */
export interface Page<T> {
  items: T[];
  pagination: Pagination;
}

/** What the backend ExceptionHandlerMiddleware sends for a failed call (401, 404, 409, 422, 500 ...). */
export interface ApiErrorBody {
  success: false;
  statusCode: number;
  message: string;
  traceId: string;
}

/** Query parameters for every paged list. The server defaults are pageIndex 1 and pageSize 10. */
export interface PageQuery {
  pageIndex?: number;
  pageSize?: number;
}

export interface Page<T> {
  items: T[];
  pagination: Pagination;
}
