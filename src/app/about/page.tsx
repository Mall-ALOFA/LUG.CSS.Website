import { Metadata } from 'next';
import { getSiteConfig } from '@/lib/content';
import { Card } from '@/components/ui/Card';
import { LinkButton } from '@/components/ui/Button';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about the Computer Science Society at Lancaster University Ghana - our mission, history, and what we do',
};

export default function AboutPage() {
  const site = getSiteConfig();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="mb-16 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">About CSS</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            {site.description}
          </p>
        </section>

        {/* Mission & Vision */}
        <section className="mb-16">
          <div className="grid gap-8 md:grid-cols-2">
            <Card className="p-8">
              <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                To empower Lancaster University Ghana students with the technical skills, professional networks, and community support needed to thrive in the technology industry. We believe that everyone should have access to quality tech education and opportunities, regardless of their background or experience level.
              </p>
            </Card>

            <Card className="p-8">
              <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Vision</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                To be the leading student technology community in Ghana, producing graduates who are not only technically excellent but also collaborative, innovative, and socially responsible. We envision a future where every LUG student has the confidence and skills to build impactful technology solutions.
              </p>
            </Card>
          </div>
        </section>

        {/* What We Do */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">What We Do</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <ActivityCard
              icon="code"
              title="Workshops & Training"
              description="Hands-on sessions covering Git, React, Python, AI/ML, databases, cloud computing, and more. Led by peers and industry professionals."
              items={["Weekly coding sessions", "Beginner-friendly tracks", "Advanced deep-dives", "Industry guest speakers"]}
            />
            <ActivityCard
              icon="users"
              title="Hackathons & Competitions"
              description="Annual hackathons, game jams, coding competitions, and CTF challenges with prizes, mentorship, and networking opportunities."
              items={["24-hour hackathons", "Game development jams", "Algorithm competitions", "Industry-sponsored prizes"]}
            />
            <ActivityCard
              icon="megaphone"
              title="Tech Talks & Seminars"
              description="Talks from industry leaders, alumni, and researchers on cutting-edge topics, career paths, and technology trends."
              items={["Industry expert talks", "Alumni career panels", "Research presentations", "Q&A sessions"]}
            />
            <ActivityCard
              icon="heart"
              title="Community & Socials"
              description="Game nights, movie screenings, study groups, and casual meetups to build friendships and support networks."
              items={["Monthly game nights", "Study groups", "Peer mentoring", "Welcome events"]}
            />
            <ActivityCard
              icon="briefcase"
              title="Career Development"
              description="Resume reviews, mock interviews, internship connections, portfolio building, and job board access."
              items={["Resume workshops", "Mock interviews", "Internship referrals", "Portfolio reviews"]}
            />
            <ActivityCard
              icon="book"
              title="Resources & Documentation"
              description="Curated learning paths, cheat sheets, project templates, and a knowledge base for self-paced learning."
              items={["Learning roadmaps", "Code templates", "Best practices guides", "Recorded sessions"]}
            />
          </div>
        </section>

        {/* History */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">Our Story</h2>
          <Card className="p-8 max-w-4xl mx-auto">
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                The Computer Science Society (CSS) at Lancaster University Ghana was founded in <strong>2020</strong> by a group of passionate students who wanted to create a supportive community for technology enthusiasts on campus.
              </p>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                What started as a small study group has grown into one of the most active student societies at LUG, with over <strong>100 active members</strong> and <strong>20+ events annually</strong>. We've hosted hackathons with industry sponsors, workshops with international speakers, and helped dozens of students land internships and jobs at top tech companies.
              </p>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                We're affiliated with the <strong>Lancaster University Ghana School of Computing</strong> and work closely with the <strong>Student Union</strong> to advocate for student needs and improve the tech education experience on campus.
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                Today, CSS continues to evolve — expanding our workshop offerings, building stronger industry partnerships, and creating more opportunities for our members to learn, build, and grow together.
              </p>
            </div>
          </Card>
        </section>

        {/* Affiliations */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">Affiliated With</h2>
          <div className="flex flex-wrap items-center justify-center gap-8">
            <AffiliationLogo name="Lancaster University Ghana" url="https://lancaster.edu.gh" />
            <AffiliationLogo name="School of Computing" url="https://lancaster.edu.gh/computing" />
            <AffiliationLogo name="Student Union" url="https://lancaster.edu.gh/student-life" />
            <AffiliationLogo name="Google Developer Groups" url="https://gdg.community.dev/gdg-accra/" />
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <Card className="p-12 bg-primary-600 dark:bg-primary-800">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Join Us?</h2>
            <p className="text-primary-100 text-lg mb-8 max-w-xl mx-auto">
              Become part of a community that codes together, learns together, and grows together.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <LinkButton size="lg" variant="secondary" href={site.hero.primaryCTA.href} target="_blank" rel="noopener noreferrer">
                {site.hero.primaryCTA.text}
              </LinkButton>
              <LinkButton size="lg" variant="outline" className="border-white text-white hover:bg-primary-700" href="/contact">
                Learn More
              </LinkButton>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}

function ActivityCard({ icon, title, description, items }: { icon: string; title: string; description: string; items: string[] }) {
  const icons = {
    code: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    users: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    megaphone: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
      </svg>
    ),
    heart: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    briefcase: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    book: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  };

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow h-full">
      <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 mb-4">
        {icons[icon as keyof typeof icons] || icons.code}
      </div>
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 mb-4">{description}</p>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <svg className="w-4 h-4 text-primary-600 dark:text-primary-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </Card>
  );
}

function AffiliationLogo({ name, url }: { name: string; url: string }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium" aria-label={name}>
      {name}
    </a>
  );
}