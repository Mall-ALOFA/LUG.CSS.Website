'use client';

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';
import type { ContactItem } from '@/types';

const contactIcons = {
  email: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  whatsapp: (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378 9.86 9.86 0 01-1.379-5.031c0-5.418 4.418-9.834 9.834-9.834s9.834 4.416 9.834 9.834c0 5.418-4.416 9.834-9.834 9.834a9.839 9.839 0 01-4.693-1.099c-.162-.044-.327.012-.44.105-.157.129-.278.327-.297.505-.038.338-.11.686-.143 1.023-.077.797-.293 1.577-.631 2.29-.306.644-.71 1.261-1.206 1.825-.467.534-1.043.958-1.717 1.239-.67.28-1.28.39-1.797.31" />
    </svg>
  ),
  discord: (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.618-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.675 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.083.083 0 00.031.057 19.9 19.9 0 005.994 4.77.078.078 0 00.084-.028 14.09 14.09 0 00.743-.654.076.076 0 00-.042-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.007-.128 10.15 10.15 0 01.373-.373.074.074 0 01.107-.008c3.572 0 6.945-.86 10.199-.86s6.577.86 10.149.86a.074.074 0 01.107.008 10.15 10.15 0 01.373.373.077.077 0 01-.007.128 13.147 13.147 0 01-1.872.892.077.077 0 00-.041.107 14 14 0 00.742.654.077.077 0 00.084.028 19.839 19.839 0 005.994-4.77.077.077 0 00.031-.057c.418-4.477-.419-9.01-3.563-13.66a.061.061 0 00-.031-.027zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  ),
  location: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
};

const typeColors: Record<string, string> = {
  email: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  whatsapp: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  discord: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
  location: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
};

export function ContactCard({ contact }: { contact: ContactItem }) {
  const icon = contactIcons[contact.type];
  const badgeColor = typeColors[contact.type] || typeColors.email;

  return (
    <Card className="group hover:shadow-lg transition-shadow duration-300 h-full">
      <div className="flex items-start gap-4">
        <div className={cn(
          'flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center',
          badgeColor
        )}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-gray-900 dark:text-white">{contact.label}</h3>
            <Badge variant="outline" className={badgeColor}>{contact.type}</Badge>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-2">{contact.description}</p>
          {contact.link ? (
            <a
              href={contact.link}
              target={contact.type !== 'location' ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-primary-600 dark:text-primary-400 hover:underline text-sm font-medium group-hover:text-primary-700 dark:group-hover:text-primary-300 transition-colors"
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
  );
}