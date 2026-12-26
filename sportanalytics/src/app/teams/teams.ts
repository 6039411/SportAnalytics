import { Component, computed, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Meta } from '@angular/platform-browser';
import { Data } from '../data';
import { Team } from '../team';
import { TeamStanding } from '../team-standing';
import { Season } from '../season';

@Component({
  selector: 'app-teams',
  imports: [DecimalPipe],
  templateUrl: './teams.html',
  styleUrl: './teams.scss',
})
export class Teams {
  teams = signal<Team[]>([]);
  seasons = signal<Season[]>([]);
  standings = signal<TeamStanding[]>([]);
  search = signal<string>('');
  year = signal<string>('2024');

  // Zoveel teams tonen we maximaal in de lijst (zoals in het wireframe)
  readonly limit = 6;

  filteredTeams = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.teams().filter((team) => team.name.toLowerCase().includes(term));
  });

  visibleTeams = computed(() => this.filteredTeams().slice(0, this.limit));

  constructor(private data: Data, private meta: Meta) {
    this.meta.updateTag({ name: 'description', content: 'Alle Formule 1-teams (constructeurs) op een rij, met nationaliteit en de constructeursstand per seizoen, inclusief punten en gewonnen races.' });
    this.meta.updateTag({ name: 'keywords', content: 'formule 1, teams, constructeurs, constructeursstand' });
    this.meta.updateTag({ name: 'author', content: 'Spuranthi Srirangam' });

    this.data.getTeams().subscribe((response) => {
      const sorted = [...(response ?? [])].sort((a, b) => a.name.localeCompare(b.name));
      this.teams.set(sorted);
    });

    this.data.getSeasons().subscribe((response) => {
      this.seasons.set(response ?? []);
    });

    this.loadStandings();
  }

  loadStandings() {
    this.data.getTeamStandings(this.year()).subscribe((response) => {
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