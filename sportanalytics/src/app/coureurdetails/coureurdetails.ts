import { Component, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Data } from '../data';
import { Driver } from '../driver';
import { RaceResult } from '../race-result';

@Component({
  selector: 'app-coureurdetails',
  imports: [RouterLink, DatePipe, DecimalPipe],
  templateUrl: './coureurdetails.html',
  styleUrl: './coureurdetails.scss',
})
export class Coureurdetails {
  driver = signal<Driver | null>(null);
  results = signal<RaceResult[]>([]);

  constructor(private data: Data, private route: ActivatedRoute) {
    this.route.params.subscribe((params: any) => {
      const id: string = params.id;

      this.driver.set(null);
      this.results.set([]);

      this.data.getDriver(id).subscribe((response) => {
        const driver = Array.isArray(response) ? response[0] : response;
        this.driver.set(driver ?? null);
      });

      this.data.getDriverResults(id).subscribe((response) => {
        this.results.set(response ?? []);
      });
    });
  }
}