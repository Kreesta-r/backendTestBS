import { Injectable, ForbiddenException } from '@nestjs/common';
import { DataService, Loan } from '../data/data.service';

@Injectable()
export class LoansService {
  constructor(private dataService: DataService) {}

  getAllLoans(userRole: string, status?: string) {
    let loans = this.dataService.getLoans();

    if (status) {
      loans = loans.filter(loan => loan.status === status);
    }

    // Apply role-based field restrictions
    return loans.map(loan => {
      if (userRole === 'staff') {
        const { applicant: { totalLoan, ...applicantRest }, ...loanRest } = loan;
        return { ...loanRest, applicant: applicantRest };
      }
      return loan; // admin and superadmin see everything
    });
  }

  getLoansByUserEmail(email: string) {
    const loans = this.dataService.getLoans();
    const userLoans = loans.filter(loan => loan.applicant.email === email);
    return { loans: userLoans };
  }

  getExpiredLoans(userRole: string) {
    const loans = this.dataService.getLoans();
    const now = new Date();
    
    const expiredLoans = loans.filter(loan => {
      const maturityDate = new Date(loan.maturityDate.replace(' ', 'T'));
      return maturityDate < now;
    });

    return expiredLoans.map(loan => {
      if (userRole === 'staff') {
        const { applicant: { totalLoan, ...applicantRest }, ...loanRest } = loan;
        return { ...loanRest, applicant: applicantRest };
      }
      return loan;
    });
  }

  deleteLoan(loanId: string) {
    this.dataService.deleteLoan(loanId);
    return { message: 'Loan deleted successfully' };
  }
}
