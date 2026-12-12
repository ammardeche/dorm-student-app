import { Pipe } from '@angular/core';
import type { PipeTransform } from '@angular/core';

@Pipe({
  name: 'money',
})
export class MoneyPipe implements PipeTransform {
  transform(value: number, decimals = 2): string {
    return `${value.toFixed(decimals)} zł`;
  }
}
