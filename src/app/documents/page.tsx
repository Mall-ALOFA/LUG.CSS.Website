import { Metadata } from 'next';
import { Card } from '@/components/ui/Card';
import { LinkButton } from '@/components/ui/Button';
import { getSiteConfig } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Documents',
  description: 'Official documents, constitution, policies, and meeting minutes of the Computer Science Society at Lancaster University Ghana',
};

const documents = [
  {
    category: 'Governance',
    items: [
      { title: 'Society Constitution', description: 'The governing document outlining our structure, roles, and procedures', href: '/documents/constitution.pdf', type: 'pdf', size: '245 KB', updated: '2024-01-15' },
      { title: 'Code of Conduct', description: 'Community guidelines and behavioral expectations for all members', href: '/documents/code-of-conduct.pdf', type: 'pdf', size: '180 KB', updated: '2024-01-15' },
      { title: 'Election Procedures', description: 'Rules and processes for executive committee elections', href: '/documents/election-procedures.pdf', type: 'pdf', size: '156 KB', updated: '2024-03-01' },
    ],
  },
  {
    category: 'Meeting Minutes',
    items: [
      { title: 'AGM 2024 Minutes', description: 'Annual General Meeting minutes including election results', href: '/documents/agm-2024-minutes.pdf', type: 'pdf', size: '312 KB', updated: '2024-04-20' },
      { title: 'Exec Meeting - Oct 2024', description: 'Executive committee meeting minutes', href: '/documents/exec-oct-2024.pdf', type: 'pdf', size: '98 KB', updated: '2024-10-15' },
      { title: 'Exec Meeting - Nov 2024', description: 'Executive committee meeting minutes', href: '/documents/exec-nov-2024.pdf', type: 'pdf', size: '112 KB', updated: '2024-11-12' },
    ],
  },
  {
    category: 'Policies',
    items: [
      { title: 'Privacy Policy', description: 'How we collect, use, and protect member data', href: '/documents/privacy-policy.pdf', type: 'pdf', size: '200 KB', updated: '2024-01-15' },
      { title: 'Sponsorship Policy', description: 'Guidelines for sponsor relationships and benefits', href: '/documents/sponsorship-policy.pdf', type: 'pdf', size: '145 KB', updated: '2024-02-01' },
      { title: 'Event Safety Policy', description: 'Health and safety procedures for in-person events', href: '/documents/event-safety.pdf', type: 'pdf', size: '178 KB', updated: '2024-01-20' },
    ],
  },
  {
    category: 'Resources',
    items: [
      { title: 'Member Handbook', description: 'Complete guide for new and existing members', href: '/documents/member-handbook.pdf', type: 'pdf', size: '1.2 MB', updated: '2024-09-01' },
      { title: 'Event Planning Checklist', description: 'Template for organizing CSS events', href: '/documents/event-checklist.pdf', type: 'pdf', size: '89 KB', updated: '2024-08-15' },
      { title: 'Brand Guidelines', description: 'Logo usage, colors, typography, and design standards', href: '/documents/brand-guidelines.pdf', type: 'pdf', size: '567 KB', updated: '2024-07-01' },
    ],
  },
];

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function getFileIcon(type: string) {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  );
}

export default function DocumentsPage() {
  const site = getSiteConfig();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Documents & Resources</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            Official society documents, policies, meeting minutes, and useful resources. All documents are available for download.
          </p>
        </div>

        {/* Document Categories */}
        <div className="space-y-12">
          {documents.map((category) => (
            <section key={category.category} aria-labelledby={category.category.toLowerCase()}>
              <h2 id={category.category.toLowerCase()} className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">
                  {category.category}
                </span>
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {category.items.map((doc, index) => (
                  <Card key={index} className="p-5 hover:shadow-lg transition-shadow h-full">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
                        {getFileIcon(doc.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1 truncate">{doc.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-1">{doc.description}</p>
                        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-500 mb-3">
                          <span className="flex items-center gap-1">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Updated: {formatDate(doc.updated)}
                          </span>
                          <span className="flex items-center gap-1">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                            </svg>
                            {doc.size}
                          </span>
                        </div>
                        <LinkButton size="sm" variant="outline" href={doc.href} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                          Download
                        </LinkButton>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* GitHub Repository Link */}
        <section className="mt-16">
          <Card className="p-8 text-center border-2 border-dashed border-gray-200 dark:border-gray-700">
            <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">View on GitHub</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-xl mx-auto">
              All documents are version-controlled in our GitHub repository. View history, suggest changes, or contribute improvements.
            </p>
            <LinkButton variant="outline" href={site.social.github} target="_blank" rel="noopener noreferrer">
              View Repository →
            </LinkButton>
          </Card>
        </section>
      </div>
    </div>
  );
}