import { Metadata } from 'next';
import { EventCard } from '@/components/sections/EventCard';
import { getAllEvents, getUpcomingEvents, getPastEvents, getEventsByCategory, getSiteConfig } from '@/lib/content';
import { Badge } from '@/components/ui/Badge';
import { LinkButton } from '@/components/ui/Button';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Events',
  description: 'Upcoming and past events from the Computer Science Society at Lancaster University Ghana',
};

const categories = ['All', 'Hackathon', 'Talk', 'Workshop', 'Social', 'Game Jam', 'Career', 'AGM', 'Other'] as const;

export default function EventsPage() {
  const site = getSiteConfig();
  const allEvents = getAllEvents();
  const upcomingEvents = getUpcomingEvents();
  const pastEvents = getPastEvents();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Events & Activities</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            From hackathons and tech talks to game nights and workshops — there's always something happening at CSS.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Event categories">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                category === 'All'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-primary-100 hover:text-primary-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-primary-900/30 dark:hover:text-primary-400'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Upcoming Events */}
        {upcomingEvents.length > 0 && (
          <section className="mb-16" aria-labelledby="upcoming-events">
            <div className="flex items-center justify-between mb-8">
              <h2 id="upcoming-events" className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                Upcoming Events
                <Badge variant="success">{upcomingEvents.length}</Badge>
              </h2>
              <Link href="/events?view=upcoming" className="text-primary-600 dark:text-primary-400 hover:underline text-sm font-medium">
                View All →
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.slice(0, 6).map((event) => (
                <EventCard key={event.slug} event={event} />
              ))}
            </div>
          </section>
        )}

        {/* Past Events */}
        {pastEvents.length > 0 && (
          <section aria-labelledby="past-events">
            <div className="flex items-center justify-between mb-8">
              <h2 id="past-events" className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                Past Events
                <Badge variant="default">{pastEvents.length}</Badge>
              </h2>
              <Link href="/events?view=past" className="text-primary-600 dark:text-primary-400 hover:underline text-sm font-medium">
                View All →
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pastEvents.slice(0, 9).map((event) => (
                <EventCard key={event.slug} event={event} />
              ))}
            </div>
            
            {pastEvents.length > 9 && (
              <div className="mt-8 text-center">
                <LinkButton variant="outline" className="w-full sm:w-auto" href="/events?view=past">
                  Load More Events ({pastEvents.length - 9} more)
                </LinkButton>
              </div>
            )}
          </section>
        )}

        {allEvents.length === 0 && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 mb-6">
              <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No Events Yet</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Check back soon for upcoming events!</p>
            <LinkButton href="/contact">Get in Touch</LinkButton>
          </div>
        )}
      </div>
    </div>
  );
}