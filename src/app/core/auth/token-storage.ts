import { Service } from '@angular/core';

@Service()
export class TokenStorage {
  private readonly keyToken = 'token';

  get(): string | null {
    return localStorage.getItem(this.keyToken);
  }

  save(token: string): void {
    localStorage.setItem(this.keyToken, token);
  }

  clear(): void {
    localStorage.removeItem(this.keyToken);
  }
}
