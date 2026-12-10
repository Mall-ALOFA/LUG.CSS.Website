import { Metadata } from 'next';
import { getContacts, getSiteConfig } from '@/lib/content';
import { Card } from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'Contact & Support',
  description: 'Get in touch with the Computer Science Society at Lancaster University Ghana',
};

export default function ContactPage() {
  const site = getSiteConfig();
  const contacts = getContacts();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Contact & Support</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Have questions? Need help? Want to collaborate? We're here to help. Reach out through any of our channels below.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-16">
          {contacts.support.map((contact) => (
            <Card key={contact.id} className="group hover:shadow-lg transition-shadow duration-300 h-full">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white">{contact.label}</h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">{contact.description}</p>
                  {contact.link ? (
                    <a
                      href={contact.link}
                      target={contact.type !== 'location' ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary-600 dark:text-primary-400 hover:underline text-sm font-medium"
                    >
                      {contact.value}
                      {contact.type !== 'location' && (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      )}
                    </a>
                  ) : (
                    <span className="text-gray-900 dark:text-white font-medium">{contact.value}</span>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">Quick Actions</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 max-w-4xl mx-auto">
            <QuickActionCard
              icon={
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.618-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.675 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.083.083 0 00.031.057 19.9 19.9 0 005.994 4.77.078.078 0 00.084-.028 14.09 14.09 0 00.743-.654.076.076 0 00-.042-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.007-.128 10.15 10.15 0 01.373-.373.074.074 0 01.107-.008c3.572 0 6.945-.86 10.199-.86s6.577.86 10.149.86a.074.074 0 01.107.008 10.15 10.15 0 01.373.373.077.077 0 01-.007.128 13.147 13.147 0 01-1.872.892.077.077 0 00-.041.107 14 14 0 00.742.654.077.077 0 00.084.028 19.839 19.839 0 005.994-4.77.077.077 0 00.031-.057c.418-4.477-.419-9.01-3.563-13.66a.061.061 0 00-.031-.027zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
              }
              title="Join Discord"
              description="Chat with members in real-time"
              href={site.social.discord}
              external
            />
            <QuickActionCard
              icon={
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              }
              title="Email Us"
              description="Send us a message directly"
              href={`mailto:${site.social.email}`}
              external
            />
            <QuickActionCard
              icon={
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              }
              title="GitHub"
              description="View our projects &amp; contribute"
              href={site.social.github}
              external
            />
            <QuickActionCard
              icon={
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.314 2.232.852.432.529.696 1.253.853 2.23.048 1.064.06 1.377.06 3.861 0 2.483-.012 2.837-.06 3.86-.158 1.017-.44 1.758-.904 2.218-.464.464-1.205.748-2.217.904-1.023.048-1.377.06-3.86.06-2.483 0-2.837-.012-3.86-.06-1.018-.158-1.758-.44-2.218-.904-.46-.464-.744-1.205-.904-2.217C2.013 14.837 2 14.483 2 12c0-2.483.013-2.837.06-3.86.048-1.025.328-1.767.872-2.227.544-.46 1.286-.74 2.227-.87 1.024-.048 1.378-.06 3.861-.06zm-.061 2.04c-2.138 0-2.373.01-3.28.034-1.002.027-1.544.27-1.92.687-.382.42-.63.96-.68 1.544-.025 1.002-.034 1.237-.034 3.28 0 2.138.01 2.373.034 3.28.027 1.002.27 1.544.687 1.92.42.382.96.63 1.544.68.978.025 1.212.034 3.28.034 2.138 0 2.373-.01 3.28-.034 1.002-.027 1.544-.27 1.92-.687.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.42.67-.96.68-1.544.024-1.002.034-1.237-.034-3.28" clipRule="evenodd" />
                </svg>
              }
              title="Instagram"
              description="Follow our journey"
              href={site.social.instagram}
              external
            />
          </div>
        </section>

        {/* Office Hours */}
        <section className="mb-16">
          <div className="max-w-2xl mx-auto">
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center flex items-center justify-center gap-2">
                <svg className="w-6 h-6 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Office Hours
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-center mb-6">
                Visit us in person during office hours (check Discord for current schedule)
              </p>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                  {site.contact.office}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  {site.contact.address}
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* FAQ / Help Section */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: "How do I become a member?",
                a: "Membership is free and open to all Lancaster University Ghana students. Join our Discord server and fill out the membership form in the #welcome channel, or attend any of our events and speak to an executive member."
              },
              {
                q: "Can non-CS students join?",
                a: "Absolutely! CSS welcomes students from all departments who are interested in technology, programming, or just want to be part of our community."
              },
              {
                q: "How do I propose an event or workshop?",
                a: "We love member-driven initiatives! Contact our Events Officer or Education Officer via Discord or email (events@lug-css.com / education@lug-css.com) with your idea."
              },
              {
                q: "Are events free to attend?",
                a: "Most of our events and workshops are completely free for members. Some special events (like hackathons with prizes) may have a small registration fee, which is always clearly stated."
              },
              {
                q: "How can I become an executive member?",
                a: "Executive positions are elected annually at our Annual General Meeting (AGM). Any active member can run for a position. Keep an eye on announcements around March/April each year."
              },
            ].map((faq, index) => (
              <details key={index} className="group">
                <summary className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl cursor-pointer list-none hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <span className="font-medium text-gray-900 dark:text-white">{faq.q}</span>
                  <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="pt-2 pb-4 px-4 text-gray-600 dark:text-gray-400">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function QuickActionCard({ icon, title, description, href, external }: { icon: React.ReactNode; title: string; description: string; href: string; external?: boolean }) {
  return (
    <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className="block">
      <Card className="text-center p-6 hover:shadow-lg transition-shadow">
        <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
          {icon}
        </div>
        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
      </Card>
    </a>
  );
}