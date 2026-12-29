import { HttpErrorResponse } from '@angular/common/http';

import { ApiError } from './api-error';

describe('ApiError.isOffline', () => {
  it('is true when the request never reached the server (status 0)', () => {
    const error = ApiError.from(new HttpErrorResponse({ status: 0 }));

    expect(error.isOffline).toBe(true);
  });

  it('is false for a normal server error', () => {
    const error = ApiError.from(new HttpErrorResponse({ status: 500, error: { message: 'Boom' } }));

    expect(error.isOffline).toBe(false);
  });

  it('is false for a wrong password (401)', () => {
    const error = ApiError.from(new HttpErrorResponse({ status: 401 }));

    expect(error.isOffline).toBe(false);
  });
});
