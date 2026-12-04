import React from 'react';
import { Header } from './Header';
import { TopNav } from './TopNav';
import { DisclaimerFooter } from './DisclaimerFooter';

interface PageLayoutProps {
  children: React.ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex night-bg text-surface-100 font-sans antialiased">
      {/* Top horizontal navigation bar */}
      <TopNav />

      {/* Main workspace container */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0 pt-14">
        {/* Header - sticky top */}
        <Header />

        {/* Dynamic page content wrapper */}
        <main className="flex-grow overflow-x-hidden">
          {children}
        </main>

        {/* Legal disclaimer - must remain visible */}
        <DisclaimerFooter />
      </div>
    </div>
  );
};
