import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { LeaguesService } from 'src/app/services/leagues.service';

@Component({
  selector: 'app-leagues-list',
  templateUrl: './leagues-list.component.html',
  styleUrls: ['./leagues-list.component.css']
})
export class LeaguesListComponent implements OnInit {

  leagues: any[] = [];
  filteredLeagues: any[] = [];

  searchText: string = '';
  selectedSport: string = '';

  sports: string[] = [];

  selectedBadge: string | null = null;
  @Input() league: any;  
  @Output() clicked = new EventEmitter<any>();

  constructor(private leaguesService: LeaguesService) { }

  ngOnInit(): void {
    this.leaguesService.getAllLeagues().subscribe((data: any) => {
      this.leagues = data.leagues;
      this.filteredLeagues = this.leagues;
      this.sports = [...new Set(this.leagues.map(l => l.strSport))];
    });
  }

  filter(): void {
    this.filteredLeagues = this.leagues.filter(l =>
      l.strLeague.toLowerCase().includes(this.searchText.toLowerCase()) &&
      (this.selectedSport === '' || l.strSport === this.selectedSport)
    );
  }

  showBadge(league: any) {
    this.selectedBadge = null;

    this.leaguesService.getBadgeByLeagueId(league.idLeague).subscribe((resp: any) => {
      if (resp?.seasons?.length > 0) {
        this.selectedBadge = resp.seasons[0].strBadge;
      } else {
        this.selectedBadge = 'NO BADGE FOUND';
      }
    });
  }
  onClick(): void {
    this.clicked.emit(this.league);
  }
}
