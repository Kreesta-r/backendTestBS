import { DataService, Loan } from '../data/data.service';
export declare class LoansService {
    private dataService;
    constructor(dataService: DataService);
    getAllLoans(userRole: string, status?: string): {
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
    getLoansByUserEmail(email: string): {
        loans: Loan[];
    };
    getExpiredLoans(userRole: string): {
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
    deleteLoan(loanId: string): {
        message: string;
    };
}
