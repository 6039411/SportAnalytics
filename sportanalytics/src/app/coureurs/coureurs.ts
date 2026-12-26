import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { Data } from '../data';
import { Driver } from '../driver';
import { DriverStanding } from '../driver-standing';
import { Season } from '../season';

@Component({
  selector: 'app-coureurs',
  imports: [RouterLink],
  templateUrl: './coureurs.html',
  styleUrl: './coureurs.scss',
})
export class Coureurs {
  drivers = signal<Driver[]>([]);
  seasons = signal<Season[]>([]);
  standings = signal<DriverStanding[]>([]);
  search = signal<string>('');
  year = signal<string>('2024');

  filteredDrivers = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.drivers().filter((driver) =>
      (driver.forename + ' ' + driver.surname).toLowerCase().includes(term)
    );
  });

  topStandings = computed(() => this.standings().slice(0, 10));

  constructor(private data: Data, private meta: Meta) {
    this.meta.updateTag({ name: 'description', content: 'Bekijk alle Formule 1-coureurs sinds 1950 en de kampioenschapstand per seizoen. Zoek een coureur op naam en open zijn profiel met alle race-uitslagen.' });
    this.meta.updateTag({ name: 'keywords', content: 'formule 1, coureurs, kampioenschapstand, profiel' });
    this.meta.updateTag({ name: 'author', content: 'Spuranthi Srirangam' });

    this.data.getDrivers().subscribe((response) => {
      this.drivers.set(response ?? []);
    });

    this.data.getSeasons().subscribe((response) => {
      this.seasons.set(response ?? []);
    });

    this.loadStandings();
  }

  loadStandings() {
    this.data.getDriverStandings(this.year()).subscribe((response) => {
      this.standings.set(response ?? []);
    });
  }

  onSearch(event: Event) {
    this.search.set((event.target as HTMLInputElement).value);
  }

  onYearChange(event: Event) {
    this.year.set((event.target as HTMLSelectElement).value);
    this.loadStandings();
  }
}