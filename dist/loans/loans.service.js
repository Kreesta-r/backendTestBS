"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoansService = void 0;
const common_1 = require("@nestjs/common");
const data_service_1 = require("../data/data.service");
let LoansService = class LoansService {
    dataService;
    constructor(dataService) {
        this.dataService = dataService;
    }
    getAllLoans(userRole, status) {
        let loans = this.dataService.getLoans();
        if (status) {
            loans = loans.filter(loan => loan.status === status);
        }
        return loans.map(loan => {
            if (userRole === 'staff') {
                const { applicant: { totalLoan, ...applicantRest }, ...loanRest } = loan;
                return { ...loanRest, applicant: applicantRest };
            }
            return loan;
        });
    }
    getLoansByUserEmail(email) {
        const loans = this.dataService.getLoans();
        const userLoans = loans.filter(loan => loan.applicant.email === email);
        return { loans: userLoans };
    }
    getExpiredLoans(userRole) {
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
    deleteLoan(loanId) {
        this.dataService.deleteLoan(loanId);
        return { message: 'Loan deleted successfully' };
    }
};
exports.LoansService = LoansService;
exports.LoansService = LoansService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [data_service_1.DataService])
], LoansService);
//# sourceMappingURL=loans.service.js.map