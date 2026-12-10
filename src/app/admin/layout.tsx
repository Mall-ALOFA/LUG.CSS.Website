import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CMS Admin - LUG CSS',
  robots: 'noindex, nofollow',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}