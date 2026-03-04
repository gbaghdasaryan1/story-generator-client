import { ReactNode } from 'react';
import { MarketingHeader } from './MarketingHeader';
import { MarketingFooter } from './MarketingFooter';
import styles from './MarketingLayout.module.scss';

interface MarketingLayoutProps {
  children: ReactNode;
}

export const MarketingLayout: React.FC<MarketingLayoutProps> = ({
  children,
}) => {
  return (
    <div className={styles.layout}>
      <MarketingHeader />
      <main className={styles.main}>{children}</main>
      <MarketingFooter />
    </div>
  );
};
