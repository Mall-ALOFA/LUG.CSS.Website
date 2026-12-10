import { Hero } from '@/components/sections/Hero';
import { EventCard } from '@/components/sections/EventCard';
import { WorkshopCard } from '@/components/sections/WorkshopCard';
import { getUpcomingEvents, getUpcomingWorkshops, getSiteConfig } from '@/lib/content';
import Link from 'next/link';
import { LinkButton } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function HomePage() {
  const site = getSiteConfig();
  const upcomingEvents = getUpcomingEvents().slice(0, 3);
  const upcomingWorkshops = getUpcomingWorkshops().slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      
      {/* Upcoming Events Section */}
      {upcomingEvents.length > 0 && (
        <section className="py-16 sm:py-24 bg-white dark:bg-gray-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Upcoming Events</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Join us for exciting events and activities</p>
              </div>
              <Link href="/events" className="text-primary-600 dark:text-primary-400 hover:underline font-medium">
                View All Events →
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((event) => (
                <EventCard key={event.slug} event={event} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Upcoming Workshops Section */}
      {upcomingWorkshops.length > 0 && (
        <section className="py-16 sm:py-24 bg-gray-50 dark:bg-gray-900">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Upcoming Workshops</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Learn new skills with hands-on sessions</p>
              </div>
              <Link href="/workshops" className="text-primary-600 dark:text-primary-400 hover:underline font-medium">
                View All Workshops →
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingWorkshops.map((workshop) => (
                <WorkshopCard key={workshop.slug} workshop={workshop} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features/Stats Section */}
      <section className="py-16 sm:py-24 bg-white dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Why Join CSS?</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2 max-w-2xl mx-auto">
              We're more than just a society - we're a community that grows together
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <FeatureCard
              icon="users"
              title="Community"
              description="Connect with fellow CS students, make friends, and build your network in a supportive environment."
            />
            <FeatureCard
              icon="code"
              title="Skill Building"
              description="Hands-on workshops, hackathons, and tech talks covering everything from Git to AI/ML."
            />
            <FeatureCard
              icon="rocket"
              title="Career Growth"
              description="Industry connections, mentorship, portfolio projects, and internship opportunities."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-primary-600 dark:bg-primary-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Join the Community?
          </h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Become part of Lancaster University Ghana's most vibrant tech community. Free membership for all students.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <LinkButton size="lg" variant="secondary" href={site.hero.primaryCTA.href} target="_blank" rel="noopener noreferrer">
              {site.hero.primaryCTA.text}
            </LinkButton>
            <LinkButton size="lg" variant="outline" className="border-white text-white hover:bg-primary-700" href="/contact">
              Contact Us
            </LinkButton>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  const icons = {
    users: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    code: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    rocket: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 19l1-11a2 2 0 00-1.732-3L4.707 4.707a2 2 0 000 2.828l8.586 8.586a2 2 0 002.828 0l4.243-4.243a2 2 0 000-2.828L13.707 4.707a2 2 0 00-2.828 0l-2.828 2.828" />
      </svg>
    ),
  };

  return (
    <Card className="text-center hover:shadow-lg transition-shadow duration-300 h-full">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 mb-6">
        {icons[icon as keyof typeof icons] || icons.code}
      </div>
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{description}</p>
    </Card>
  );
}