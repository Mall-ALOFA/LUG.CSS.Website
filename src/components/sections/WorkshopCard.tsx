'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDateShort, getLevelColor } from '@/lib/utils';
import type { Workshop } from '@/types';

interface WorkshopCardProps {
  workshop: Workshop;
  variant?: 'default' | 'featured' | 'compact';
}

export function WorkshopCard({ workshop, variant = 'default' }: WorkshopCardProps) {
  if (variant === 'compact') {
    return (
      <Link href={`/workshops/${workshop.slug}`} className="group flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
        <div className="flex-shrink-0 w-16 h-16 rounded-lg bg-primary-100 dark:bg-primary-900/30 relative overflow-hidden">
          <Image
            src={workshop.image}
            alt=""
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="64px"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {workshop.title}
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">{formatDateShort(workshop.date)} · {workshop.duration}</p>
        </div>
        <Badge variant="outline" className={getLevelColor(workshop.level)} size="sm">{workshop.level}</Badge>
      </Link>
    );
  }

  if (variant === 'featured') {
    return (
      <article className="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow duration-300">
        <Link href={`/workshops/${workshop.slug}`} className="block">
          <div className="relative h-48 sm:h-64 overflow-hidden">
            <Image
              src={workshop.image}
              alt={workshop.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
              <Badge variant="outline" className={getLevelColor(workshop.level)}>
                {workshop.level}
              </Badge>
              {workshop.series && (
                <Badge variant="secondary">{workshop.series}</Badge>
              )}
            </div>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {workshop.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{workshop.description}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {formatDateShort(workshop.date)}
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {workshop.duration}
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {workshop.location}
              </span>
            </div>
            <Button variant="outline" className="w-full group-hover:variant-primary group-hover:bg-primary-600 group-hover:text-white">
              Register →
            </Button>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className="group overflow-hidden rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-300">
      <Link href={`/workshops/${workshop.slug}`} className="block">
        <div className="relative h-40 overflow-hidden">
          <Image
            src={workshop.image}
            alt={workshop.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge variant="outline" className={getLevelColor(workshop.level)}>
              {workshop.level}
            </Badge>
            {workshop.series && (
              <Badge variant="secondary">{workshop.series}</Badge>
            )}
          </div>
        </div>
        <div className="p-5">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-1">
            {workshop.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">{workshop.description}</p>
          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mb-4">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {formatDateShort(workshop.date)}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {workshop.duration}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400 dark:text-gray-500">{workshop.instructor}</span>
            <Button variant="ghost" size="sm" className="group-hover:variant-primary group-hover:bg-primary-50 group-hover:text-primary-600">
              Register →
            </Button>
          </div>
        </div>
      </Link>
    </article>
  );
}