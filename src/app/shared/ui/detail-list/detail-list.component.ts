import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-detail-list',
  templateUrl: './detail-list.component.html',
})
export class DetailListComponent {
  // Static placeholder values, like the rest of this card, until the stay API supplies the floor data.
  protected readonly yourRoom = 204;
  protected readonly rooms = Array.from({ length: 10 }, (_, i) => 201 + i);
}
