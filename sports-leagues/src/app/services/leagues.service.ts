import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, shareReplay } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LeaguesService {
  private leaguesUrl = 'https://www.thesportsdb.com/api/v1/json/3/all_leagues.php';
  private seasonsUrl = 'https://www.thesportsdb.com/api/v1/json/3/search_all_seasons.php?badge=1&id=';

  private leaguesCache$: Observable<any> | null = null;
  private badgeCache: Map<string, Observable<any>> = new Map();

  constructor(private http: HttpClient) {}

  getAllLeagues(): Observable<any> {
    if (!this.leaguesCache$) {
      this.leaguesCache$ = this.http.get(this.leaguesUrl).pipe(
        shareReplay(1)
      );
    }
    return this.leaguesCache$;
  }

  getBadgeByLeagueId(id: string): Observable<any> {
    if (!this.badgeCache.has(id)) {
      const request = this.http
        .get(this.seasonsUrl + id)
        .pipe(shareReplay(1));

      this.badgeCache.set(id, request);
    }
    return this.badgeCache.get(id)!;
  }
}
