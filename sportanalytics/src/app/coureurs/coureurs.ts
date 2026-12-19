import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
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

  constructor(private data: Data) {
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