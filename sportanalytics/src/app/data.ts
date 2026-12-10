import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Season } from './season';
import { Race } from './race';
import { RaceResult } from './race-result';

@Service()
export class Data {
    private readonly http = inject(HttpClient);
    private readonly baseUrl = 'https://webteacher.nl/formule1/json.php';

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
}
