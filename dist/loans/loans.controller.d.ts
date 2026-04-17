import { LoansService } from './loans.service';
export declare class LoansController {
    private readonly loansService;
    constructor(loansService: LoansService);
    getAllLoans(req: any, status: string): {
        applicant: {
            name: string;
            email: string;
            telephone: string;
        };
        id: string;
        amount: string;
        maturityDate: string;
        status: string;
        createdAt: string;
    }[];
    getExpiredLoans(req: any): {
        applicant: {
            name: string;
            email: string;
            telephone: string;
        };
        id: string;
        amount: string;
        maturityDate: string;
        status: string;
        createdAt: string;
    }[];
    getLoansByUserEmail(userEmail: string): {
        loans: import("../data/data.service").Loan[];
    };
}
export declare class LoanActionsController {
    private readonly loansService;
    constructor(loansService: LoansService);
    deleteLoan(loanId: string): {
        message: string;
    };
}
