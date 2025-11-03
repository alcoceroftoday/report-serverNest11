import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from 'generated/prisma/client';
import { PrinterService } from '../printer/printer.service';
import { getHelloWorldReport } from '../reports/hello-world.report';
import { getEmploymentLetter } from '../reports/employment-letter.report';

@Injectable()
export class BasicReportsService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    await this.$connect();
    console.log('Connected to database');
  }

  constructor(private readonly printer: PrinterService) {
    super();
  }

  hello() {
    const docDefinition = getHelloWorldReport({ name: 'david' });
    return this.printer.createPdf(docDefinition);
  }

  employmentLetter() {
    const docDefinition = getEmploymentLetter({ name: 'david' });
    return this.printer.createPdf(docDefinition);
  }
}
