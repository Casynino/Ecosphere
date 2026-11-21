import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { sectors } from '@/content/sectors';
import type { Locale } from '@/content/types';
import { Link } from '@/i18n/navigation';

/**
 * The sectors as pictures, each linking to its section on the Sectors page.
 * Phones and tablets: two across. Wide screens: three across, with a line of
 * text on each. Any number of sectors lines up (an odd last one on a phone or
 * tablet spans the full width).
 */
export async function SectorsSection({ locale }: { locale: Locale }) {
  const t = await getTranslations('home.sectors');

  return (
    <section className="py-10 lg:py-14">
      <Container>
          <SectionHeading title={t('title')} intro={t('intro')} action={<ArrowLink href="/sectors">{t('link')}</ArrowLink>} />
          <ul
            data-reveal
            className="mt-5 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-3 lg:gap-5 max-lg:[&>li:last-child:nth-child(odd)]:col-span-2 max-lg:[&>li:last-child:nth-child(odd)>a]:aspect-[2/1]"
          >
            {sectors.map((sector) => (
              <li key={sector.slug}>
                <Link
                  href={`/sectors#${sector.slug}`}
                  className="group on-dark relative isolate flex aspect-[4/5] h-full flex-col justify-end overflow-hidden rounded-card p-4 text-white sm:p-6 lg:aspect-[16/10]"
                >
                  <Image
                    src={sector.image.src}
                    alt={sector.image.alt[locale]}
                    fill
                    sizes="(min-width: 1024px) 400px, 50vw"
                    quality={60}
                    placeholder="blur"
                    className="-z-20 object-cover transition-transform duration-700 ease-glide group-hover:scale-[1.04]"
                    style={{ objectPosition: sector.image.position }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(5_42_48/0.92)_0%,rgb(5_42_48/0.3)_50%,rgb(5_42_48/0.05)_100%)]"
                  />
                  <h3 className="text-xl font-extrabold tracking-[-0.03em] sm:text-[1.625rem]">
                    {sector.name[locale]}
                  </h3>
                  <p className="mt-2 hidden max-w-md leading-snug text-white/90 sm:block">
                    {sector.short[locale]}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
      </Container>
    </section>
  );
}
