import { Pipe, type PipeTransform } from '@angular/core';

@Pipe({ name: 'timeAgo' })
export class TimeAgoPipe implements PipeTransform {
  // TODO you: "2 h" (today), "Yesterday", otherwise "3 Dec"
  transform(iso: string): string {
    return iso;
  }
}
