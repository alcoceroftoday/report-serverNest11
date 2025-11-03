import { Content } from 'pdfmake/interfaces';
import { DateFormatter } from '../../helpers/date-formatter';

const logo: Content = {
  image: 'src/assets/tucan-code-logo.png',
  width: 100,
  height: 100,
  background: '#FFFFFF',
  alignment: 'left',
  margin: [20, 0, 0, 20],
};
interface HeaderOptions {
  title?: string;
  subtitle?: string;
  showLogo?: boolean;
  ShowDate?: boolean;
}

export const HeaderSection = (options: HeaderOptions): Content => {
  const { title, subtitle, showLogo = true, ShowDate = true } = options;

  const headerLogo: Content = showLogo ? logo : '';
  const headerDate: Content = ShowDate
    ? {
        text: DateFormatter.getDDMMYYYY(new Date()),
        alignment: 'right',
        margin: [20, 20],
      }
    : '';
  const headerTitle: Content = title
    ? {
        text: title,
        alignment: 'center',
      }
    : '';

  return {
    columns: [headerLogo, headerTitle, headerDate],
  };
};
