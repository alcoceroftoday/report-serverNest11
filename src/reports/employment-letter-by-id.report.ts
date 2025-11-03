import type { StyleDictionary, TDocumentDefinitions } from 'pdfmake/interfaces';
import { HeaderSection } from './serctions/header.section';
import { DateFormatter } from '../helpers/date-formatter';

interface ReportValues {
  employerName: string;
  employerPosition: string;
  employeeName: string;
  employeePosition: string;
  employeeStartDate: Date;
  employeeHours: string;
  employeeWorkSchedule: string;
  employerCompany: string;
}
const style: StyleDictionary = {
  header: {
    fontSize: 22,
    bold: true,
    alignment: 'center',
    margin: [0, 60, 0, 20],
  },
  body: {
    alignment: 'justify',
    margin: [0, 0, 0, 50],
  },
  signature: {
    fontSize: 14,
    bold: true,
  },
  footer: {
    fontSize: 10,
    italics: true,
    alignment: 'center',
    margin: [0, 0, 0, 20],
  },
};

export const getEmploymentLetterById = (
  values: ReportValues,
): TDocumentDefinitions => {
  const {
    employerName,
    employerPosition,
    employeeName,
    employeePosition,
    employeeStartDate,
    employeeHours,
    employeeWorkSchedule,
    employerCompany,
  } = values;
  const docDefinition: TDocumentDefinitions = {
    styles: style,
    pageMargins: [40, 60, 40, 60],
    header: HeaderSection({
      showLogo: true,
      ShowDate: true,
      // title: 'certificado',
    }),

    content: [
      {
        text: `CONSTANCIA DE EMPLEO`,
        style: 'header',
      },
      {
        text: ` Yo, ${employerName}, en mi calidad de ${employerPosition} de ${employerCompany}, por medio de la presente certifico que ${employeeName} ha sido empleado en nuestra empresa desde el ${DateFormatter.getDDMMYYYY(new Date(employeeStartDate))}.\n\nDurante su empleo, el Sr./Sra. ${employeeName} ha desempeñado el cargo de ${employerPosition}, demostrando responsabilidad, compromiso y habilidades profesionales en sus labores.\n\nLa jornada laboral del Sr./ Sra. ${employeePosition} es de ${employeeHours} horas semanales, con un horario de ${employeeWorkSchedule}, cumpliendo con las políticas y procedimientos establecidos por la empresa.\n\nEsta constancia se expide a solicitud del interesado para los fines que considere conveniente.\n\n`,
        style: 'body',
      },
      {
        text: ` Atentamente,\n${employerName}\n${employerPosition}\n${employerCompany}\n${DateFormatter.getDDMMYYYY(new Date())}`,
        style: 'signature',
      },
    ],

    footer: {
      text: 'Este documento es una constancia de empleo y no representa un compromiso laboral.',
      style: 'footer',
    },
  };

  return docDefinition;
};
