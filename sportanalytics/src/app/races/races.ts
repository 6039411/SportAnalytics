import { Component, computed, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { Data } from '../data';
import { Season } from '../season';
import { Race } from '../race';
import { RaceResult } from '../race-result';

@Component({
  selector: 'app-races',
  imports: [RouterLink, DatePipe, DecimalPipe],
  templateUrl: './races.html',
  styleUrl: './races.scss',
})
export class Races {
  seasons = signal<Season[]>([]);
  races = signal<Race[]>([]);
  results = signal<RaceResult[]>([]);
  year = signal<string>('');
  round = signal<string | null>(null);
  loading = signal<boolean>(false);
  error = signal<boolean>(false);

  // De eerste drie uit de uitslag = het podium
  podium = computed(() => this.results().slice(0, 3));

  // meta tags voor SEO
  constructor(private data: Data, private route: ActivatedRoute, private router: Router, private meta: Meta) {
    this.meta.updateTag({ name: 'description', content: 'Alle Formule 1-races per seizoen van 1950 tot en met 2025: bekijk de datum, circuit en land van elke Grand Prix en open de volledige uitslag met podium en punten.' });
    this.meta.updateTag({ name: 'keywords', content: 'formule 1, races, seizoenen, uitslagen, podium' });
    this.meta.updateTag({ name: 'author', content: 'Spuranthi Srirangam' });

    this.data.getSeasons().subscribe((response) => {
      this.seasons.set(response ?? []);
    });

    this.route.params.subscribe((params: any) => {
      const year: string = params.year;
      const round: string | null = params.round ?? null;

      this.year.set(year);
      this.round.set(round);
      this.races.set([]);
      this.results.set([]);
      this.error.set(false);
      this.loading.set(true);

      if (round) {
        this.data.getRaceResults(year, round).subscribe({
          next: (response) => {
            this.results.set(response ?? []);
            this.loading.set(false);
          },
          error: () => {
            this.error.set(true);
            this.loading.set(false);
          },
        });
      } else {
        this.data.getRaces(year).subscribe({
          next: (response) => {
            this.races.set(response ?? []);
            this.loading.set(false);
          },
          error: () => {
            this.error.set(true);
            this.loading.set(false);
          },
        });
      }
    });
  }


  onYearChange(event: Event) {
    const year = (event.target as HTMLSelectElement).value;
    this.router.navigate(['/races', year]);
  }
}