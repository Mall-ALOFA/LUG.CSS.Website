'use client';

import Image from 'next/image';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';
import type { Executive } from '@/types';

interface ExecutiveCardProps {
  executive: Executive;
  variant?: 'default' | 'compact' | 'detailed';
}

const socialIcons = {
  github: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
    </svg>
  ),
  linkedin: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
    </svg>
  ),
  twitter: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
    </svg>
  ),
  instagram: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.314 2.232.852.432.529.696 1.253.853 2.23.048 1.064.06 1.377.06 3.861 0 2.483-.012 2.837-.06 3.86-.158 1.017-.44 1.758-.904 2.218-.464.464-1.205.748-2.217.904-1.023.048-1.377.06-3.86.06-2.483 0-2.837-.012-3.86-.06-1.018-.158-1.758-.44-2.218-.904-.46-.464-.744-1.205-.904-2.217C2.013 14.837 2 14.483 2 12c0-2.483.013-2.837.06-3.86.048-1.025.328-1.767.872-2.227.544-.46 1.286-.74 2.227-.87 1.024-.048 1.378-.06 3.861-.06zm-.061 2.04c-2.138 0-2.373.01-3.28.034-1.002.027-1.544.27-1.92.687-.382.42-.63.96-.68 1.544-.025 1.002-.034 1.237-.034 3.28 0 2.138.01 2.373.034 3.28.027 1.002.27 1.544.687 1.92.42.382.96.63 1.544.68.978.025 1.212.034 3.28.034 2.138 0 2.373-.01 3.28-.034 1.002-.027 1.544-.27 1.92-.687.42-.42.67-.96.68-1.544.024-1.002.034-1.237.034-3.28 0-2.138-.01-2.373-.034-3.28-.027-1.002-.27-1.544-.687-1.92-.42-.382-.96-.63-1.544-.68-.978-.025-1.212-.034-3.28-.034zm0 4.08c-1.747 0-3.228 1.48-3.228 3.272 0 1.8 1.481 3.272 3.228 3.272 1.746 0 3.227-1.472 3.227-3.272 0-1.792-1.48-3.272-3.227-3.272zm0 11.268c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8zm3.272-19.785c0-1.809-1.47-3.279-3.279-3.279-1.81 0-3.28 1.47-3.28 3.279 0 1.81 1.47 3.28 3.28 3.28 1.809 0 3.279-1.47 3.279-3.28z" clipRule="evenodd" />
    </svg>
  ),
  email: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  ),
};

function SocialLink({ platform, url }: { platform: keyof typeof socialIcons; url: string | undefined }) {
  if (!url) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors p-1"
      aria-label={platform}
    >
      {socialIcons[platform]}
    </a>
  );
}

export function ExecutiveCard({ executive, variant = 'default' }: ExecutiveCardProps) {
  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
        <div className="flex-shrink-0 w-14 h-14 rounded-full bg-primary-100 dark:bg-primary-900/30 overflow-hidden relative">
          <Image
            src={executive.photo}
            alt={executive.name}
            fill
            className="object-cover"
            sizes="56px"
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{executive.name}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{executive.role}</p>
        </div>
      </div>
    );
  }

  if (variant === 'detailed') {
    return (
      <article className="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow duration-300">
        <div className="relative h-64 overflow-hidden">
          <Image
            src={executive.photo}
            alt={executive.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
            <Badge variant="primary">{executive.role}</Badge>
            <Badge variant="outline" className="bg-white/90 dark:bg-gray-800/90">{executive.pronouns}</Badge>
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{executive.name}</h3>
          <p className="text-primary-600 dark:text-primary-400 font-medium mb-4">{executive.role}</p>
          <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">{executive.bio}</p>
          <div className="flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-700">
            <SocialLink platform="github" url={executive.social.github} />
            <SocialLink platform="linkedin" url={executive.social.linkedin} />
            <SocialLink platform="twitter" url={executive.social.twitter} />
            <SocialLink platform="instagram" url={executive.social.instagram} />
            <SocialLink platform="email" url={executive.social.email} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <Card className="text-center group h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-primary-100 dark:bg-primary-900/30 ring-4 ring-white dark:ring-gray-800 group-hover:ring-primary-200 dark:group-hover:ring-primary-800 transition-colors">
        <Image
          src={executive.photo}
          alt={executive.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="128px"
        />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{executive.name}</h3>
      <Badge variant="primary" className="mb-2">{executive.role}</Badge>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{executive.bio}</p>
      <div className="flex items-center justify-center gap-2 pt-2">
        <SocialLink platform="github" url={executive.social.github} />
        <SocialLink platform="linkedin" url={executive.social.linkedin} />
        <SocialLink platform="twitter" url={executive.social.twitter} />
        <SocialLink platform="instagram" url={executive.social.instagram} />
        <SocialLink platform="email" url={executive.social.email} />
      </div>
    </Card>
  );
}