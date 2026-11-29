import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { navItems, site, whatsappLink } from '@/content/site';
import { Link } from '@/i18n/navigation';
import logo from '@/public/brand/logo.png';
import { WhatsAppIcon } from './WhatsAppButton';

export async function Footer() {
  const t = await getTranslations();
  const { address } = site;

  return (
    <footer className="on-dark relative bg-[#021316] text-white">
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.3fr] lg:py-16">
        <div>
          <Image src={logo} alt="Ecosphere Solutions" sizes="190px" className="h-14 w-auto" />
          <p className="mt-5 max-w-sm text-white/75">{t('footer.description')}</p>
          <p className="mt-4 font-display text-xl text-white">{t('common.tagline')}</p>
        </div>

        <nav aria-label={t('footer.footerNav')}>
          <h2 className="font-sans text-sm font-semibold tracking-normal text-white/60">{t('footer.quickLinks')}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1 md:grid-cols-1">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link href={item.href} className="inline-block py-1.5 text-white/85 transition-colors hover:text-accent">
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-semibold tracking-normal text-white/60">{t('footer.contactTitle')}</h2>
          <ul className="mt-4 space-y-3.5 text-white/85">
            <li className="flex gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <address className="not-italic">
                {address.street}, {address.district},<br />
                {address.city}, {address.country}
              </address>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <a href={`tel:${site.phone.e164}`} className="transition-colors hover:text-accent">
                {site.phone.display}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="break-all transition-colors hover:text-accent">
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <WhatsAppIcon className="mt-1 h-5 w-5 shrink-0 text-accent" />
              <a href={whatsappLink(t('common.whatsappGreeting'))} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">
                {t('contact.whatsappCta')}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        {/* Extra room at the foot on phones, so the floating WhatsApp button never covers the credit. */}
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-1 px-5 pb-24 pt-5 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8 sm:py-4 sm:pr-24">
          <p>{t('footer.rights', { year: new Date().getFullYear() })}</p>
          {/* Same styling as the credit on ZELab: quiet words, a brighter name and a small arrow. */}
          <a
            href={site.credit.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 shrink-0 items-center gap-1 text-white/60 transition-colors hover:text-white"
          >
            {site.credit.prefix}{' '}
            <span className="font-semibold text-white/90 transition-colors group-hover:text-accent">{site.credit.name}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
