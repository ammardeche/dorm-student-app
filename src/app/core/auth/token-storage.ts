import { Service } from '@angular/core';

@Service()
export class TokenStorage {
  private readonly KeyToken = 'token';

  get(): string | null {
    return localStorage.getItem(this.KeyToken);
  }

  save(token: string): void {
    return localStorage.setItem(this.KeyToken, token);
  }

  clear(): void {
    localStorage.removeItem(this.KeyToken);
  }
}
