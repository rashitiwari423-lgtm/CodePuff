import React from 'react';
import PdfDesktopHeader from '../components/layout/PdfDesktopHeader';
import PdfBottomNav from '../components/layout/PdfBottomNav';
import Shop from '../components/shop/Shop';
import { useTheme } from '../context/ThemeContext';

export default function ShopPage() {
  const { theme } = useTheme();
  const pageBg = theme?.pdf?.pageBg || '#F7EEFC';

  return (
    <div
      className="relative flex min-h-screen w-full flex-col overflow-x-hidden pb-24 transition-colors duration-300 md:pb-10"
      style={{ backgroundColor: pageBg }}
    >
      <PdfDesktopHeader />
      <Shop />
      <PdfBottomNav />
    </div>
  );
}
