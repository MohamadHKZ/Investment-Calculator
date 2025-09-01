import { Component, computed, EventEmitter, Output, Signal, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalculateInvestmentService } from '../services/CalculateInvestment.service';
import { tick } from '@angular/core/testing';
@Component({
  selector: 'app-calculator',
  imports: [FormsModule],
  templateUrl: './calculator.html',
  styleUrl: './calculator.css'
})
export class Calculator {
  constructor(private annualInfoService: CalculateInvestmentService) {}

  investmentInfo = signal({
    investmentAmount: 0,
    annualInvestment: 0,
    expectedReturn: 0,
    investmentDuration: 0
  });

  @Output() annualInfo = new EventEmitter<AnnualInfo[]>();

  onSubmit() {
    this.annualInfo.emit(this.annualInfoService.calculateInvestmentResults(this.investmentInfo()));
  }

    get log()
  {
    console.log('calculator re-evaluated');
    return;
  }
}
