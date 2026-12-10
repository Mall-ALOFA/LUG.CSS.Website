import { Metadata } from 'next';
import { WorkshopCard } from '@/components/sections/WorkshopCard';
import { getAllWorkshops, getUpcomingWorkshops, getPastWorkshops, getSiteConfig } from '@/lib/content';
import { Badge } from '@/components/ui/Badge';
import { LinkButton } from '@/components/ui/Button';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Workshops',
  description: 'Hands-on workshops and skill-building sessions from the Computer Science Society at Lancaster University Ghana',
};

const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'] as const;

export default function WorkshopsPage() {
  const site = getSiteConfig();
  const allWorkshops = getAllWorkshops();
  const upcomingWorkshops = getUpcomingWorkshops();
  const pastWorkshops = getPastWorkshops();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Workshops</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            Hands-on learning sessions to build your technical skills. From Git basics to React, AI/ML, and more.
          </p>
        </div>

        {/* Level Filters */}
        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Workshop levels">
          {levels.map((level) => (
            <button
              key={level}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                level === 'All'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-primary-100 hover:text-primary-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-primary-900/30 dark:hover:text-primary-400'
              }`}
            >
              {level}
            </button>
          ))}
        </div>

        {/* Upcoming Workshops */}
        {upcomingWorkshops.length > 0 && (
          <section className="mb-16" aria-labelledby="upcoming-workshops">
            <div className="flex items-center justify-between mb-8">
              <h2 id="upcoming-workshops" className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                Upcoming Workshops
                <Badge variant="success">{upcomingWorkshops.length}</Badge>
              </h2>
              <Link href="/workshops?view=upcoming" className="text-primary-600 dark:text-primary-400 hover:underline text-sm font-medium">
                View All →
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingWorkshops.slice(0, 6).map((workshop) => (
                <WorkshopCard key={workshop.slug} workshop={workshop} />
              ))}
            </div>
          </section>
        )}

        {/* Past Workshops */}
        {pastWorkshops.length > 0 && (
          <section aria-labelledby="past-workshops">
            <div className="flex items-center justify-between mb-8">
              <h2 id="past-workshops" className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                Past Workshops
                <Badge variant="default">{pastWorkshops.length}</Badge>
              </h2>
              <Link href="/workshops?view=past" className="text-primary-600 dark:text-primary-400 hover:underline text-sm font-medium">
                View All →
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pastWorkshops.slice(0, 9).map((workshop) => (
                <WorkshopCard key={workshop.slug} workshop={workshop} />
              ))}
            </div>
            
            {pastWorkshops.length > 9 && (
              <div className="mt-8 text-center">
                <LinkButton variant="outline" className="w-full sm:w-auto" href="/workshops?view=past">
                  Load More Workshops ({pastWorkshops.length - 9} more)
                </LinkButton>
              </div>
            )}
          </section>
        )}

        {allWorkshops.length === 0 && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 mb-6">
              <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No Workshops Yet</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Check back soon for upcoming workshops!</p>
            <LinkButton href="/contact">Get in Touch</LinkButton>
          </div>
        )}
      </div>
    </div>
  );
}