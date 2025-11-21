import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { LeaguesListComponent } from './components/leagues-list/leagues-list.component';
import { LeagueCardComponent } from './components/league-card/league-card.component';
import { AppComponent } from './app.component';

@NgModule({
  declarations: [
    AppComponent,
    LeaguesListComponent,
    LeagueCardComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
