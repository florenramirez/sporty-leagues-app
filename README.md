# sporty-leagues

Frontend Assignment - Sports Leagues Component

Project Overview: he project simulates a simplified component of an online bookmaker platform, where users can browse sports leagues, filter them, and view season badges.

Features Implemented
- Fetch and display a list of sports leagues from All Leagues API.
- Display fields for each league: strLeague, strSport
- strLeagueAlternate
Filter leagues by: 
- Search bar
- Dropdown
Clicking on a league fetches and displays its season badge via the Season Badge API.
Component-based architecture with LeagueCardComponent and LeaguesListComponent.
Responsive and functional UI

Tech Stack
Angular 16
Typescript
RxJs
HTML/CSS

Generation of components and folders
ng new sports-leagues --routing=false --style=css
ng g c app/components/leagues-list --skip-tests
ng g c app/components/league-card --skip-tests
ng g s app/services/leagues --skip-tests

Install and run the proyect
npm install
ng serve -o

Tools & AI Assistance
Qodo: for basic css style and check if nothing has a mayor error.
Angular Schematics: creat basic components. 
Angular Snippets: generate quickly angular code to not write everything



