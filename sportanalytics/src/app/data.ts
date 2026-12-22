import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Season } from './season';
import { Race } from './race';
import { RaceResult } from './race-result';
import { Driver } from './driver';
import { DriverStanding } from './driver-standing';
import { Team } from './team';
import { TeamStanding } from './team-standing';
import { Circuit } from './circuit';

@Service()
export class Data {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://webteacher.nl/formule1/json.php';

  // ---------- Races ----------
  getSeasons() {
    return this.http.get<Season[]>(this.baseUrl + '?data=seasons');
  }

  getRaces(year: string) {
    return this.http.get<Race[]>(this.baseUrl + '?data=races&year=' + year);
  }

  getRaceResults(year: string, round: string) {
    return this.http.get<RaceResult[]>(
      this.baseUrl + '?data=results&year=' + year + '&round=' + round
    );
  }

  // ---------- Coureurs ----------
  getDrivers() {
    return this.http.get<Driver[]>(this.baseUrl + '?data=drivers');
  }

  // Let op: controleer of deze feed een lijst of één object teruggeeft (zie het component)
  getDriver(id: string) {
    return this.http.get<Driver | Driver[]>(this.baseUrl + '?data=drivers&driverid=' + id);
  }

  getDriverStandings(year: string) {
    return this.http.get<DriverStanding[]>(this.baseUrl + '?data=driverstandings&year=' + year);
  }

  getDriverResults(id: string) {
    return this.http.get<RaceResult[]>(this.baseUrl + '?data=results&driverid=' + id);
  }

  // ---------- Teams ----------
  getTeams() {
    return this.http.get<Team[]>(this.baseUrl + '?data=constructors');
  }

  getTeamStandings(year: string) {
    return this.http.get<TeamStanding[]>(this.baseUrl + '?data=constructorstandings&year=' + year);
  }

  // ---------- Circuits ----------
  getCircuits() {
    return this.http.get<Circuit[]>(this.baseUrl + '?data=circuits');
  }
}