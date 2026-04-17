import { Injectable, OnModuleInit } from '@nestjs/common';
import * as fs from 'fs/promises';
import * as path from 'path';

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

@Injectable()
export class DataService implements OnModuleInit {
  private staffs: Staff[] = [];
  private loans: Loan[] = [];

  async onModuleInit() {
    await this.loadData();
  }

  private async loadData() {
    try {
      const staffsPath = path.resolve(process.cwd(), '../staffs.json');
      const loansPath = path.resolve(process.cwd(), '../loans.json');

      const staffsRaw = await fs.readFile(staffsPath, 'utf-8');
      this.staffs = JSON.parse(staffsRaw);

      const loansRaw = await fs.readFile(loansPath, 'utf-8');
      this.loans = JSON.parse(loansRaw);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  }

  getStaffs(): Staff[] {
    return this.staffs;
  }

  getLoans(): Loan[] {
    return this.loans;
  }

  deleteLoan(loanId: string) {
    this.loans = this.loans.filter(l => l.id !== loanId);
  }
}
