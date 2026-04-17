import { Controller, Get, Delete, Param, Query, UseGuards, Req, ForbiddenException } from '@nestjs/common';
import { LoansService } from './loans.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';

@Controller('loans')
@UseGuards(JwtAuthGuard, RolesGuard)
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  @Get()
  getAllLoans(@Req() req: any, @Query('status') status: string) {
    return this.loansService.getAllLoans(req.user.role, status);
  }

  @Get('expired')
  getExpiredLoans(@Req() req: any) {
    return this.loansService.getExpiredLoans(req.user.role);
  }

  @Get(':userEmail/get')
  getLoansByUserEmail(@Param('userEmail') userEmail: string) {
    return this.loansService.getLoansByUserEmail(userEmail);
  }
}

@Controller('loan')
@UseGuards(JwtAuthGuard, RolesGuard)
export class LoanActionsController {
  constructor(private readonly loansService: LoansService) {}

  @Delete(':loanId/delete')
  @Roles('superAdmin')
  deleteLoan(@Param('loanId') loanId: string) {
    return this.loansService.deleteLoan(loanId);
  }
}
