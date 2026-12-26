import { Component, computed, signal } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { Data } from '../data';
import { Circuit } from '../circuit';

@Component({
  selector: 'app-circuits',
  imports: [],
  templateUrl: './circuits.html',
  styleUrl: './circuits.scss',
})
export class Circuits {
  circuits = signal<Circuit[]>([]);
  search = signal<string>('');
  country = signal<string>('');

  // Zoveel circuits tonen we maximaal (zoals in het wireframe)
  readonly limit = 12;

  // Alle landen uit de feed, zonder dubbelen en op alfabet
  countries = computed(() => {
    const all = this.circuits().map((circuit) => circuit.country);
    return [...new Set(all)].filter((country) => country).sort();
  });

  filteredCircuits = computed(() => {
    const term = this.search().trim().toLowerCase();
    const country = this.country();

    return this.circuits().filter(
      (circuit) =>
        (!country || circuit.country === country) &&
        (circuit.name + ' ' + circuit.location).toLowerCase().includes(term)
    );
  });

  visibleCircuits = computed(() => this.filteredCircuits().slice(0, this.limit));

  constructor(private data: Data, private meta: Meta) {
    this.meta.updateTag({ name: 'description', content: 'Ontdek alle Formule 1-circuits van de wereld. Zoek op circuit of plaats, filter op land en bekijk waar de Grands Prix zijn gereden.' });
    this.meta.updateTag({ name: 'keywords', content: 'formule 1, circuits, landen, grand prix' });
    this.meta.updateTag({ name: 'author', content: 'Spuranthi Srirangam' });

    this.data.getCircuits().subscribe((response) => {
      const sorted = [...(response ?? [])].sort((a, b) => a.name.localeCompare(b.name));
      this.circuits.set(sorted);
    });
  }

  onSearch(event: Event) {
    this.search.set((event.target as HTMLInputElement).value);
  }

  onCountryChange(event: Event) {
    this.country.set((event.target as HTMLSelectElement).value);
  }
}