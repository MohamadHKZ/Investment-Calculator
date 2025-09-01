import { Component, input, Input, inputBinding, signal, Signal } from '@angular/core';

@Component({
  selector: 'app-annual-results-table',
  imports: [],
  templateUrl: './annual-results-table.html',
  styleUrl: './annual-results-table.css'
})
export class AnnualResultsTable {
   items = input<AnnualInfo[]>([]);

  get displayedColumns(): string[] {
    return this.items() && this.items().length > 0 ? Object.keys(this.items()[0]) : [];
  }

  get log()
  {
    console.log('annual-results-table re-evaluated');
    return;
  }
}
