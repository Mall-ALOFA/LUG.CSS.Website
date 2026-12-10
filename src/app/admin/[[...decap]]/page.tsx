import AdminClient from './AdminClient';

export const metadata = {
  title: 'CMS Admin - LUG CSS',
  robots: 'noindex, nofollow',
};

export const dynamic = 'force-dynamic';

export default function AdminPage() {
  return <AdminClient />;
}