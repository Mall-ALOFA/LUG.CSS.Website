import Link from 'next/link';
import { Logo, LogoWithText } from '@/components/ui/Logo';
import { getSiteConfig } from '@/lib/content';

export function Footer() {
  const site = getSiteConfig();

  const footerLinks = {
    Society: [
      { name: 'About Us', href: '/about' },
      { name: 'Executives', href: '/executives' },
      { name: 'Events', href: '/events' },
      { name: 'Workshops', href: '/workshops' },
      { name: 'Documents', href: '/documents' },
    ],
    Community: [
      { name: 'Discord', href: site.social.discord, external: true },
      { name: 'GitHub', href: site.social.github, external: true },
      { name: 'LinkedIn', href: site.social.linkedin, external: true },
      { name: 'Instagram', href: site.social.instagram, external: true },
    ],
    Support: [
      { name: 'Contact Us', href: '/contact' },
      { name: 'Email', href: `mailto:${site.social.email}`, external: true },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Code of Conduct', href: '/conduct' },
    ],
    University: [
      { name: 'Lancaster University Ghana', href: 'https://lancaster.edu.gh', external: true },
      { name: 'School of Computing', href: 'https://lancaster.edu.gh/computing', external: true },
      { name: 'Student Union', href: 'https://lancaster.edu.gh/student-life', external: true },
    ],
  };

  const socialIcons = {
    discord: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.618-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.675 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.083.083 0 0 0 .031.057 19.9 19.9 0 0 0 5.994 4.77.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 .743-.654.076.076 0 0 0-.042-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.007-.128 10.15 10.15 0 0 1 .373-.373.074.074 0 0 1 .107-.008c3.572 0 6.945-.86 10.199-.86s6.577.86 10.149.86a.074.074 0 0 1 .107.008 10.15 10.15 0 0 1 .373.373.077.077 0 0 1-.007.128 13.147 13.147 0 0 1-1.872.892.077.077 0 0 0-.041.107 14 14 0 0 0 .742.654.077.077 0 0 0 .084.028 19.839 19.839 0 0 0 5.994-4.77.077.077 0 0 0 .031-.057c.418-4.477-.419-9.01-3.563-13.66a.061.061 0 0 0-.031-.027zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    ),
    github: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
      </svg>
    ),
    linkedin: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
      </svg>
    ),
    instagram: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.314 2.232.852.432.529.696 1.253.853 2.23.048 1.064.06 1.377.06 3.861 0 2.483-.012 2.837-.06 3.86-.158 1.017-.44 1.758-.904 2.218-.464.464-1.205.748-2.217.904-1.023.048-1.377.06-3.86.06-2.483 0-2.837-.012-3.86-.06-1.018-.158-1.758-.44-2.218-.904-.46-.464-.744-1.205-.904-2.217C2.013 14.837 2 14.483 2 12c0-2.483.013-2.837.06-3.86.048-1.025.328-1.767.872-2.227.544-.46 1.286-.74 2.227-.87 1.024-.048 1.378-.06 3.861-.06zm-.061 2.04c-2.138 0-2.373.01-3.28.034-1.002.027-1.544.27-1.92.687-.382.42-.63.96-.68 1.544-.025 1.002-.034 1.237-.034 3.28 0 2.138.01 2.373.034 3.28.027 1.002.27 1.544.687 1.92.42.382.96.63 1.544.68.978.025 1.212.034 3.28.034 2.138 0 2.373-.01 3.28-.034 1.002-.027 1.544-.27 1.92-.687.42-.42.67-.96.68-1.544.024-1.002.034-1.237.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.382-.96-.63-1.544-.68-.978-.025-1.212-.034-3.28-.034zm0 4.08c-1.747 0-3.228 1.48-3.228 3.272 0 1.8 1.481 3.272 3.228 3.272 1.746 0 3.227-1.472 3.227-3.272 0-1.792-1.48-3.272-3.227-3.272zm0 11.268c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8zm3.272-19.785c0-1.809-1.47-3.279-3.279-3.279-1.81 0-3.28 1.47-3.28 3.279 0 1.81 1.47 3.28 3.28 3.28 1.809 0 3.279-1.47 3.279-3.28z" clipRule="evenodd" />
      </svg>
    ),
  };

  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-2" aria-label="CSS Home">
              <LogoWithText size="xl" />
            </Link>
            <p className="text-base text-gray-600 dark:text-gray-400 max-w-xs">
              {site.description}
            </p>
            <div className="flex gap-4">
              {[
                { name: 'Discord', href: site.social.discord, icon: socialIcons.discord },
                { name: 'GitHub', href: site.social.github, icon: socialIcons.github },
                { name: 'LinkedIn', href: site.social.linkedin, icon: socialIcons.linkedin },
                { name: 'Instagram', href: site.social.instagram, icon: socialIcons.instagram },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Society</h3>
                <ul className="mt-4 space-y-3" role="list">
                  {footerLinks.Society.map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Community</h3>
                <ul className="mt-4 space-y-3" role="list">
                  {footerLinks.Community.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Support</h3>
                <ul className="mt-4 space-y-3" role="list">
                  {footerLinks.Support.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">University</h3>
                <ul className="mt-4 space-y-3" role="list">
                  {footerLinks.University.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-200 dark:border-gray-800 pt-8">
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
            © 2024 {site.name}, {site.university}. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center mt-1">
            Built with ❤️ by the CSS Technical Team ·{' '}
            <a href="https://github.com/Mall-ALOFA/LUG.CSS.Website" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary-600 dark:hover:text-primary-400">
              Open Source
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}