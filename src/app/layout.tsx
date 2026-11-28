import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '🀄 لعبة الدومينو 151 | Dominoes 151',
  description: 'تحدي الدومينو الكلاسيكي بنظام القهوة البلدي، شراكة 4 لاعبين حتى 151 نقطة أو لعب فردي',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased min-h-screen bg-[#031020] text-slate-100 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
