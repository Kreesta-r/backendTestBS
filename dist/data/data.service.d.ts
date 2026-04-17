import { OnModuleInit } from '@nestjs/common';
export interface Applicant {
    name: string;
    email: string;
    telephone: string;
    totalLoan?: string;
}
export interface Loan {
    id: string;
    amount: string;
    maturityDate: string;
    status: string;
    applicant: Applicant;
    createdAt: string;
}
export interface Staff {
    id: number;
    name: string;
    email: string;
    role: 'staff' | 'admin' | 'superAdmin';
    password?: string;
}
export declare class DataService implements OnModuleInit {
    private staffs;
    private loans;
    onModuleInit(): Promise<void>;
    private loadData;
    getStaffs(): Staff[];
    getLoans(): Loan[];
    deleteLoan(loanId: string): void;
}
