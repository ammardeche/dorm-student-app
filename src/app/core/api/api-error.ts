// TODO: ApiError class + a function that turns any HTTP failure into an ApiError.

// TODO: turn failures into ApiError; on 401 clear the token and go to /login.
import { HttpErrorResponse } from '@angular/common/http';

import type { ApiErrorBody } from '../models';

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly traceId?: string,
  ) {
    super(message);
  }

  // true when the request never reached the server (offline, server is down).
  // Pages use it to show <app-no-connection> instead of a plain error text.
  get isOffline(): boolean {
    return this.status === 0;
  }

  // Turns ANY failure into an ApiError.
  static from(error: unknown): ApiError {
    if (error instanceof HttpErrorResponse) {
      // status 0 = the request never reached the server (offline, CORS, server is down)
      if (error.status === 0) {
        return new ApiError('Cannot reach the server. Check your connection.', 0);
      }
      // normal case: the .NET middleware sent { message, traceId, ... }
      const body = error.error as Partial<ApiErrorBody> | null;
      return new ApiError(body?.message ?? 'Something went wrong.', error.status, body?.traceId);
    }
    return new ApiError('Something went wrong.', -1);
  }
}
