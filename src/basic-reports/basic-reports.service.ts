import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from 'generated/prisma/client';
import { PrinterService } from '../printer/printer.service';
import { getHelloWorldReport } from '../reports/hello-world.report';
import { getEmploymentLetter } from '../reports/employment-letter.report';
import { getEmploymentLetterById } from '../reports/employment-letter-by-id.report';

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

  async employmentLetterById(employeeId: number) {
    const employee = await this.employees.findUnique({
      where: {
        id: employeeId,
      },
    });
    console.log(employee);
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }
    const docDefinition = getEmploymentLetterById({
      employerName: 'David Alcocer',
      employerPosition: 'Gerente',
      employeeName: employee.name,
      employeePosition: employee.position,
      employeeStartDate: employee.start_date,
      employeeHours: employee.hours_per_day.toString(),
      employeeWorkSchedule: employee.work_schedule,
      employerCompany: 'Empresa Alc',
    });
    return this.printer.createPdf(docDefinition);
  }
}
