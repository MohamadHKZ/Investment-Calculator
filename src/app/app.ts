import { Component, signal } from '@angular/core';
import { Header } from "./header/header";
import { Calculator } from "./calculator/calculator";
import { AnnualResultsTable } from "./annual-results-table/annual-results-table";

@Component({
  selector: 'app-root',
  imports: [Header, Calculator, AnnualResultsTable],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('InvestmentCalculator');
  protected readonly annualInfo = signal<AnnualInfo[]>([]);
    get log()
  {
    console.log('app re-evaluated');
    return;
  }
}
