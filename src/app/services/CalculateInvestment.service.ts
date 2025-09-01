import { Injectable } from '@angular/core';

@Injectable({providedIn: 'root'})
export class CalculateInvestmentService {
  calculateInvestmentResults(investmentInfo:InvestmentInfo) : AnnualInfo[] {
  const annualData = [];
  let investmentValue = investmentInfo.investmentAmount;

  for (let i = 0; i < investmentInfo.investmentDuration; i++) {
    const year = i + 1;
    const interestEarnedInYear = investmentValue * (investmentInfo.expectedReturn / 100);
    investmentValue += interestEarnedInYear + investmentInfo.annualInvestment;
    const totalInterest =
      investmentValue - investmentInfo.annualInvestment * year - investmentInfo.investmentAmount;
    annualData.push({
      year: year,
      interest: interestEarnedInYear,
      valueEndOfYear: investmentValue,
      annualInvestment: investmentInfo.annualInvestment,
      totalInterest: totalInterest,
      totalAmountInvested: investmentInfo.investmentAmount + investmentInfo.annualInvestment * year,
    });
  }

  return annualData;
}

}


