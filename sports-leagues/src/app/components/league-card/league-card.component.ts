import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-league-card',
  templateUrl: './league-card.component.html',
  styleUrls: ['./league-card.component.css']
})
export class LeagueCardComponent {
  @Input() league: any;
  @Output() clicked = new EventEmitter<void>();

  onClick() {
    this.clicked.emit();
  }
}
