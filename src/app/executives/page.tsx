import { Metadata } from 'next';
import { ExecutiveCard } from '@/components/sections/ExecutiveCard';
import { getExecutives, getAllExecutiveYears, getSiteConfig } from '@/lib/content';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Executive Committee',
  description: 'Meet the executive committee of the Computer Science Society at Lancaster University Ghana',
};

export default function ExecutivesPage() {
  const site = getSiteConfig();
  const currentExec = getExecutives();
  const pastYears = getAllExecutiveYears().filter(year => year !== currentExec.academicYear);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Executive Committee</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            The dedicated students who lead CSS and make everything happen. Elected annually by our members.
          </p>
        </div>

        {/* Current Executive */}
        {currentExec.executives.length > 0 && (
          <section className="mb-16" aria-labelledby="current-exec">
            <div className="flex items-center justify-between mb-8">
              <h2 id="current-exec" className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                {currentExec.academicYear} Executive Committee
                <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">
                  Current
                </span>
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {currentExec.executives
                .sort((a, b) => a.order - b.order)
                .map((executive) => (
                  <ExecutiveCard key={executive.id} executive={executive} />
                ))}
            </div>
          </section>
        )}

        {/* Past Executives */}
        {pastYears.length > 0 && (
          <section aria-labelledby="past-execs">
            <h2 id="past-execs" className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Past Committees</h2>
            <div className="space-y-8">
              {pastYears.map((year) => {
                const execData = getExecutives(year);
                return (
                  <details key={year} className="group">
                    <summary className="flex items-center justify-between cursor-pointer list-none p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{year} Executive Committee</h3>
                      <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </summary>
                    <div className="pt-4 pb-2">
                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {execData.executives
                          .sort((a, b) => a.order - b.order)
                          .map((executive) => (
                            <ExecutiveCard key={executive.id} executive={executive} variant="compact" />
                          ))}
                      </div>
                    </div>
                  </details>
                );
              })}
            </div>
          </section>
        )}

        {currentExec.executives.length === 0 && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 mb-6">
              <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No Executive Data</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Executive committee information will be added soon.</p>
            <Link href="/contact" className="text-primary-600 dark:text-primary-400 hover:underline font-medium">
              Contact Us
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}