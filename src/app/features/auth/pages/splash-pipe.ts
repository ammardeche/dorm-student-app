import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'splash',
})
export class SplashPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
