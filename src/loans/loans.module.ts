import { Module } from '@nestjs/common';
import { LoansService } from './loans.service';
import { LoansController, LoanActionsController } from './loans.controller';

@Module({
  providers: [LoansService],
  controllers: [LoansController, LoanActionsController]
})
export class LoansModule {}
