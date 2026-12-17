// Page bodies. Each function returns the inner HTML of <main>.
import { servicePricing, site, wa } from './content.mjs';
import { googleReviewProfile, googleReviews } from './google-reviews.mjs';
import { renderGoogleReviewCard } from './google-review-card.mjs';
import {
  href,
  icon,
  sectionHead,
  ctaBand,
  visitBlock,
  faqBlock,
  authoritiesBand,
  governmentHub,
  corporateBand,
  breadcrumbs,
  customerCountBlock,
} from './layout.mjs';

const escAttr = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const servicePriceLabel = (id, t) => {
  if (!servicePricing[id]) throw new Error(`Missing pricing metadata for service "${id}"`);
  return t.ui.pricingLabel;
};

const PHOTO_HEADERS = {
  home: { image: 'qaaf-business-meeting', width: 1600, height: 1067, mobileWidth: 800 },
  services: { image: 'qaaf-client-consultation', width: 1600, height: 1068, mobileWidth: 800 },
  'visa-emirates-id': {
    image: 'qaaf-client-consultation',
    width: 1600,
    height: 1068,
    mobileWidth: 800,
  },
  'business-setup': { image: 'qaaf-professional-team', width: 1600, height: 1067, mobileWidth: 800 },
  attestation: { image: 'qaaf-business-meeting', width: 1600, height: 1067, mobileWidth: 800 },
  about: { image: 'qaaf-business-meeting', width: 1600, height: 1067, mobileWidth: 800 },
  appointment: { image: 'qaaf-professional-team', width: 1600, height: 1067, mobileWidth: 800 },
};

const photoHeaderImage = (page, priority = false) => {
  const photo = PHOTO_HEADERS[page];
  if (!photo) throw new Error(`Missing photographic header configuration for "${page}"`);

  const source = `/assets/photography/${photo.image}`;
  const direction =
    page === 'home' || page === 'visa-emirates-id' || page === 'attestation'
      ? 'right'
      : 'left';
  return `
<picture class="photo-header-media photo-header-media--${page} image-reveal image-reveal--${direction}" aria-hidden="true">
  <source media="(max-width: 760px)"
    srcset="${source}-800.webp ${photo.mobileWidth}w, ${source}.webp 1600w"
    sizes="100vw" type="image/webp">
  <source srcset="${source}.webp 1600w" sizes="100vw" type="image/webp">
  <img src="${source}.jpg" width="${photo.width}" height="${photo.height}"
    alt="" decoding="async" fetchpriority="${priority ? 'high' : 'auto'}">
</picture>`.trim();
};

const photoPageHead = (page, content, extraClass = '') => `
<section class="page-head photo-header photo-header--${page}${extraClass ? ` ${extraClass}` : ''}">
  ${photoHeaderImage(page)}
  <span class="photo-header-overlay" aria-hidden="true"></span>
  <div class="wrap narrow photo-header-content">
    ${content.trim()}
  </div>
</section>`.trim();

const heroActions = (t, lang) => `
<div class="hero-actions">
  <div class="btn-row">
    <a class="btn btn-primary btn-lg" href="${wa(
    lang === 'ar'
      ? 'مرحباً قاف، أحتاج إلى عرض سعر لطباعة مستند.'
      : 'Hello Qaaf, I would like a quote for a document.',
  )}" target="_blank" rel="noopener">
    ${icon('whatsapp', 'ico ico-sm')}${t.home.ctaPrimary}
    </a>
    <a class="btn btn-ghost btn-lg" href="#services">${t.home.ctaSecondary}${icon('arrow', 'ico ico-sm')}</a>
  </div>
  <a class="hero-call" href="tel:${site.phoneLandlineHref}">${icon('phone', 'ico ico-sm')}<span>${t.home.ctaCall}</span></a>
</div>`;

/* ------------------------------------------------------------------- home */

export const home = (lang, t) => `
${breadcrumbs(lang, t, 'index')}
<section class="hero photo-header photo-header--home">
  ${photoHeaderImage('home', true)}
  <span class="photo-header-overlay" aria-hidden="true"></span>
  <div class="wrap hero-grid photo-header-content">
    <div class="hero-copy">
      <p class="eyebrow">${t.home.eyebrow}</p>
      <h1>${t.home.h1}</h1>
      <p class="lede">${t.home.lede}</p>
      ${heroActions(t, lang)}
      <p class="micro">${t.home.micro}</p>
      <ul class="trust-row">
        <li>${icon('check', 'ico ico-sm')}<span>${t.trust.location}</span></li>
        <li>${icon('check', 'ico ico-sm')}<span>${t.trust.licensed}</span></li>
        <li>${icon('check', 'ico ico-sm')}<span>${t.trust.bilingual}</span></li>
        <li><span class="trust-stars" aria-hidden="true">★★★★★</span><span><strong data-count-up="${googleReviewProfile.reviewCount}">${googleReviewProfile.reviewCount}</strong> ${t.trust.googleReviews}</span></li>
      </ul>
    </div>

    <aside class="hero-office-card" aria-labelledby="homepage-office-title">
      <div class="hero-office-top">
        <p class="hero-office-label">${icon('pin', 'ico ico-sm')}${t.home.officeCardLabel}</p>
        <span class="open-pill is-checking" data-open-status
          data-open="${t.ui.openNow}" data-closed="${t.ui.closedNow}"
          data-closes="${t.ui.closesAt}">${t.ui.hours}</span>
      </div>
      <h2 id="homepage-office-title">${t.home.officeCardTitle}</h2>
      <div class="hero-office-address">
        <span>${t.ui.address}</span>
        <p>${t.about.facts[6][1]}</p>
      </div>
      <div class="hero-office-license">
        <span>${t.ui.licence} · DET</span>
        <strong>${site.licence}</strong>
      </div>
      <dl class="hero-office-hours">
        ${t.contact.hours.map(([days, hours]) => `<div><dt>${days}</dt><dd>${hours}</dd></div>`).join('')}
      </dl>
      <p class="hero-office-transit">${icon('train', 'ico ico-sm')}<strong>${t.trust.metroValue}</strong><span>${t.trust.metroShort}</span></p>
      <div class="hero-office-actions">
        <a class="btn btn-primary" href="${site.maps}" target="_blank" rel="noopener noreferrer">${icon(
          'pin',
          'ico ico-sm',
        )}${t.ui.directions}</a>
        <a class="btn btn-ghost" href="${href('typing-centre-deira', lang, lang)}">${t.home.officeCardAction}${icon(
          'arrow',
          'ico ico-sm',
        )}</a>
      </div>
    </aside>
  </div>
</section>

${customerCountBlock(t, lang)}

<section class="services" id="services">
  <div class="wrap">
    ${sectionHead('', t.home.servicesTitle, t.home.servicesLede)}
    <div class="service-toolbar">
      <label class="service-search">
        <span>${icon('search', 'ico ico-sm')}<span>${t.ui.serviceSearch}</span></span>
        <input id="service-search" type="search" autocomplete="off" placeholder="${escAttr(t.ui.serviceSearchHint)}" aria-controls="home-service-list" data-count-label="${escAttr(t.ui.servicesCount)}">
      </label>
      <p class="service-count" data-service-count aria-live="polite"></p>
    </div>
    <ul class="service-grid" id="home-service-list">
      ${t.services.items
        .map(
          (s, i) => `
      <li class="service-card" data-service-card${
        s.searchTerms?.length ? ` data-service-terms="${escAttr(s.searchTerms.join(' '))}"` : ''
      }>
        <span class="service-index-no">0${i + 1}</span>
        <span class="service-icon">${icon(s.icon)}</span>
        <span class="tag">${s.tag}</span>
        <h3>${s.title}</h3>
        <p>${s.body}</p>
        <span class="service-price">${servicePriceLabel(s.id, t)}</span>
        <div class="service-card-actions">
          <a class="service-card-quote" href="${wa(
            lang === 'ar'
              ? `مرحباً قاف، أحتاج إلى عرض سعر لخدمة: ${s.title}`
              : `Hello Qaaf, I would like a quote for: ${s.title}`,
          )}" target="_blank" rel="noopener noreferrer">${t.ui.pricingLabel}</a>
          <a class="link-arrow" href="${href('services', lang, lang)}#${s.id}">${t.ui.readMore}<span class="visually-hidden"> — ${s.title}</span>${icon(
            'arrow',
            'ico ico-sm',
          )}</a>
        </div>
      </li>`,
        )
        .join('')}
    </ul>
    <p class="service-empty" data-service-empty role="status" hidden>${t.ui.noServicesFound} <a href="${href('contact', lang, lang)}">${t.ui.talkToUs}</a></p>
    <p class="center"><a class="btn btn-ghost" href="${href('services', lang, lang)}">${
      t.home.servicesCta
    }${icon('arrow', 'ico ico-sm')}</a></p>
  </div>
</section>

<section class="home-about">
  <div class="wrap home-about-grid">
    <figure class="home-about-photo image-reveal image-reveal--left">
      <picture>
        <source srcset="/assets/photography/qaaf-client-consultation-800.webp 800w, /assets/photography/qaaf-client-consultation.webp 1600w"
          sizes="(max-width: 960px) calc(100vw - 40px), 48vw" type="image/webp">
        <img src="/assets/photography/qaaf-client-consultation.jpg"
          width="1600" height="1068" loading="lazy"
          alt="${lang === 'ar'
            ? 'مستشارون يراجعون المستندات والمعلومات حول مكتب'
            : 'Consultants reviewing documents and information around an office table'}">
      </picture>
    </figure>
    <div class="home-about-copy">
      <h2>${t.about.storyTitle}</h2>
      <p>${t.about.story[0]}</p>
      <a class="link-arrow" href="${href('about', lang, lang)}">${t.ui.readMore}${icon(
        'arrow',
        'ico ico-sm',
      )}</a>
    </div>
  </div>
</section>

<section class="photo-band" aria-label="${lang === 'ar'
  ? 'بيئة استشارات قاف'
  : 'Qaaf consultation environment'}">
  <picture class="image-reveal image-reveal--up">
    <source srcset="/assets/photography/qaaf-professional-team-800.webp 800w, /assets/photography/qaaf-professional-team.webp 1600w"
      sizes="100vw" type="image/webp">
    <img src="/assets/photography/qaaf-professional-team.jpg"
      width="1600" height="1067" loading="lazy"
      alt="">
  </picture>
  <div class="photo-band-overlay">
    <div class="wrap photo-band-inner">
      <p class="eyebrow">${t.home.officeCardLabel}</p>
      <h2>${t.home.visitTitle}</h2>
      <p>${t.home.visitBody}</p>
      <a class="btn btn-invert" href="${href('typing-centre-deira', lang, lang)}">${t.home.officeCardAction}${icon(
        'arrow',
        'ico ico-sm',
      )}</a>
    </div>
  </div>
</section>

${authoritiesBand(t)}
${governmentHub(t)}
${corporateBand(t)}

<section class="steps" id="how">
  <div class="wrap">
    ${sectionHead('', t.home.stepsTitle, t.home.stepsLede)}
    <ol class="step-grid">
      ${t.home.steps
        .map(
          (s, i) => `
      <li class="step">
        <span class="step-no">0${i + 1}</span>
        <h3>${s.title}</h3>
        <p>${s.body}</p>
      </li>`,
        )
        .join('')}
    </ol>
  </div>
</section>

<section class="why">
  <div class="wrap why-grid">
    <div class="why-head">
      ${sectionHead('', t.home.whyTitle, t.home.whyLede)}
      <div class="why-note">
        <a class="link-arrow" href="${href('typing-centre-deira', lang, lang)}">${t.nav.deira}${icon(
          'arrow',
          'ico ico-sm',
        )}</a>
      </div>
    </div>
    <ul class="why-list">
      ${t.home.why
        .map(
          (w) => `
      <li>
        <span class="why-icon">${icon('check')}</span>
        <div><h3>${w.title}</h3><p>${w.body}</p></div>
      </li>`,
        )
        .join('')}
    </ul>
  </div>
</section>

${googleReviewsSection(lang, t)}

${visitBlock(t, lang)}
${faqBlock(t, t.home.faq)}
${ctaBand(t, lang)}
`;

function googleReviewsSection(lang, t) {
  const locale = lang === 'ar' ? 'ar-AE' : 'en-AE';
  const rating = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(googleReviewProfile.rating);
  const count = new Intl.NumberFormat(locale).format(googleReviewProfile.reviewCount);
  const checkedDate = new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${googleReviewProfile.lastCheckedMonth}-01T12:00:00Z`));
  const accessibleRating = t.home.reviews.ratingAccessible
    .replace('{rating}', rating)
    .replace('{count}', count);
  const ratingStars = Array.from({ length: 5 }, (_, index) => {
    const state =
      googleReviewProfile.rating >= index + 1
        ? 'is-full'
        : googleReviewProfile.rating > index
          ? 'is-half'
          : 'is-empty';
    return `<span class="google-rating-star ${state}" aria-hidden="true">★</span>`;
  }).join('');
  const cards = googleReviews
    .map((review) => renderGoogleReviewCard(review, t.home.reviews, lang))
    .join('');

  return `
<section class="home-google-reviews" id="google-reviews" aria-labelledby="google-reviews-title">
  <div class="wrap">
    <div class="section-head">
      <p class="eyebrow">${t.home.reviews.eyebrow}</p>
      <h2 id="google-reviews-title">${t.home.reviews.title}</h2>
      <p class="section-lede">${t.home.reviews.lede}</p>
    </div>
    <div class="google-reviews-layout">
      <aside class="google-rating-panel" aria-label="${escAttr(accessibleRating)}">
        <p class="google-rating-business">${t.home.reviews.businessName}</p>
        <div class="google-rating-score">
          <strong>${rating}</strong>
          <div class="google-rating-detail">
            <span class="google-rating-stars" aria-hidden="true" dir="ltr">${ratingStars}</span>
            <span class="google-rating-count">${count} ${t.home.reviews.reviewsLabel}</span>
          </div>
        </div>
        <p class="google-rating-checked">${t.home.reviews.profileChecked}
          <time datetime="${googleReviewProfile.lastCheckedMonth}">${checkedDate}</time>
        </p>
        <a class="btn btn-primary google-rating-link" href="${escAttr(googleReviewProfile.profileUrl)}"
          target="_blank" rel="noopener noreferrer">${t.home.reviews.readAll}</a>
      </aside>
      ${
        cards
          ? `<ul class="google-review-wall" aria-label="${t.home.reviews.collectionLabel}">${cards}</ul>`
          : `<div class="google-review-empty">
        <h3>${t.home.reviews.emptyTitle}</h3>
        <p>${t.home.reviews.emptyBody}</p>
      </div>`
      }
    </div>
  </div>
</section>`.trim();
}

/* --------------------------------------------------------------- services */

export const services = (lang, t) => `
${breadcrumbs(lang, t, 'services')}
${photoPageHead('services', `
    <p class="eyebrow">${t.services.eyebrow}</p>
    <h1>${t.services.h1}</h1>
    <p class="lede">${t.services.lede}</p>
    <div class="btn-row">
      <a class="btn btn-primary" href="${wa(
        lang === 'ar' ? 'مرحباً قاف، أحتاج إلى عرض سعر.' : 'Hello Qaaf, I would like a quote.',
      )}" target="_blank" rel="noopener">${icon('whatsapp', 'ico ico-sm')}${t.ui.whatsappQuote}</a>
      <a class="btn btn-ghost" href="#checklist">${t.services.checklistTitle}</a>
    </div>
`)}

<div class="service-rail">
<nav class="service-index" aria-label="${lang === 'ar' ? 'فهرس الخدمات' : 'Service index'}">
  <div class="wrap service-index-inner">
    <ul>
      ${t.services.items
        .map((s) => `<li><a href="#${s.id}">${s.title}</a></li>`)
        .join('')}
    </ul>
  </div>
</nav>

<section class="service-list">
  <div class="wrap">
    ${t.services.items
      .map(
        (s, i) => `
    <article class="service-row${i % 2 ? ' is-flipped' : ''}" id="${s.id}">
      <div class="service-row-main">
        <span class="service-icon">${icon(s.icon)}</span>
        <p class="tag">${s.tag}</p>
        <h2>${s.title}</h2>
        <p>${s.body}</p>
        <div class="service-row-links">
          ${
            s.link
              ? `<a class="link-arrow" href="${href(s.link.href, lang, lang)}">${s.link.label}${icon(
                  'arrow',
                  'ico ico-sm',
                )}</a>`
              : ''
          }
          <a class="btn btn-ghost btn-sm" href="${wa(
            lang === 'ar'
              ? `مرحباً قاف، أستفسر عن خدمة: ${s.title}`
              : `Hello Qaaf, I would like to ask about: ${s.title}`,
          )}" target="_blank" rel="noopener">${icon('whatsapp', 'ico ico-sm')}${t.ui.askAbout}</a>
        </div>
      </div>
      <div class="service-row-side">
        <h3 class="side-title">${lang === 'ar' ? 'يشمل' : 'Covers'}</h3>
        <ul class="check-list">${s.list.map((x) => `<li>${icon('check', 'ico ico-sm')}<span>${x}</span></li>`).join('')}</ul>
        ${
          s.bring
            ? `<div class="bring"><span class="bring-label">${
                lang === 'ar' ? 'أحضر معك' : 'Bring'
              }</span><p>${s.bring}</p></div>`
            : ''
        }
      </div>
    </article>`,
      )
      .join('')}
  </div>
</section>
</div>

<section class="checklist-band" id="checklist">
  <div class="wrap">
    <div class="checklist-head">
      <div>
        <p class="eyebrow">${t.services.checklistTitle}</p>
        <h2>${t.services.checklist.title}</h2>
        <p class="checklist-lede">${t.services.checklist.lede}</p>
      </div>
      <p class="checklist-count" aria-live="polite">
        <strong data-count>0</strong>
        <span>${t.services.checklist.countLabel}</span>
      </p>
    </div>

    <form class="checklist" id="checklist-form"
      data-wa="${site.whatsappNumber}"
      data-msg-title="${escAttr(t.services.checklist.messageTitle)}"
      data-service-label="${escAttr(t.services.checklist.serviceLabel)}"
      data-docs-label="${escAttr(t.services.checklist.docsLabel)}"
      data-msg-tail="${escAttr(t.services.checklist.messageTail)}"
      data-hint-service="${escAttr(t.services.checklist.chooseService)}"
      data-hint-docs="${escAttr(t.services.checklist.chooseDocument)}"
      data-copy-success="${escAttr(t.services.checklist.copied)}"
      data-copy-error="${escAttr(t.services.checklist.copyError)}"
      data-handoff-fallback="${escAttr(t.services.checklist.handoffFallback)}"
      data-handoff-open="${escAttr(t.services.checklist.handoffOpen)}">
      <label class="checklist-service">
        <span>${t.services.checklist.serviceLabel}</span>
        <select name="service" id="checklist-service" aria-controls="checklist-groups">
          <option value="">${t.services.checklist.servicePlaceholder}</option>
          ${t.services.checklist.services
            .map((service) => `<option value="${service.value}">${service.name}</option>`)
            .join('')}
        </select>
      </label>

      <div class="checklist-groups" id="checklist-groups">${t.services.checklist.services
          .map(
            (service) => `
        <fieldset class="checklist-group" data-checklist-service="${service.value}" hidden>
          <legend>${t.services.checklist.serviceLegend}</legend>
          <p class="checklist-service-name">${service.name}</p>
          <p class="checklist-docs-label">${t.services.checklist.docsLabel}</p>
          <ul>${service.items
              .map(
                (item) => `
            <li>
              <label class="check">
                <input type="checkbox" name="doc" value="${escAttr(item)}">
                <span class="check-box" aria-hidden="true">${icon('check', 'ico ico-xs')}</span>
                <span class="check-label">${item}</span>
              </label>
            </li>`,
              )
              .join('')}
          </ul>
        </fieldset>`,
          )
          .join('')}
      </div>

      <div class="checklist-actions">
        <button class="btn btn-primary" type="submit">${icon('whatsapp', 'ico ico-sm')}${
          t.services.checklist.whatsappCta
        }</button>
        <button class="btn btn-ghost" type="button" data-checklist-copy>${icon('copy', 'ico ico-sm')}${
          t.services.checklist.copyCta
        }</button>
        <button class="btn btn-ghost" type="reset">${t.services.checklist.clear}</button>
        <p class="checklist-hint" data-hint role="status" hidden></p>
        <p class="checklist-toast" data-copy-toast role="status" aria-live="polite" hidden></p>
        <p class="checklist-handoff" data-checklist-handoff role="status" hidden>
          <span></span>
          <a target="_blank" rel="noopener noreferrer"></a>
        </p>
      </div>
    </form>
  </div>
</section>

${faqBlock(t, t.services.faq, t.services.faqTitle)}
${ctaBand(t, lang)}
`;

/* --------------------------------------------------------- service detail */

const detailPage = (lang, t, data, id) => `
${breadcrumbs(lang, t, id)}
${photoPageHead(id, `
    <p class="eyebrow">${data.eyebrow}</p>
    <h1>${data.h1}</h1>
    <p class="lede">${data.lede}</p>
    <div class="btn-row">
      <a class="btn btn-primary" href="${wa(
        lang === 'ar' ? 'مرحباً قاف، أحتاج إلى عرض سعر.' : 'Hello Qaaf, I would like a quote.',
      )}" target="_blank" rel="noopener">${icon('whatsapp', 'ico ico-sm')}${t.ui.whatsappQuote}</a>
      <a class="btn btn-ghost" href="tel:${site.phoneLandlineHref}" dir="ltr">${site.phoneLandline}</a>
    </div>
`)}

<section class="detail">
  <div class="wrap detail-grid">
    <div class="detail-main">
      ${data.blocks
        .map(
          (b) => `
      <article class="detail-block">
        <h2>${b.title}</h2>
        <p>${b.body}</p>
        <ul class="check-list">${b.list.map((x) => `<li>${icon('check', 'ico ico-sm')}<span>${x}</span></li>`).join('')}</ul>
      </article>`,
        )
        .join('')}
      ${data.note ? `<p class="callout">${data.note}</p>` : ''}
      ${
        data.bring
          ? `<article class="detail-block">
        <h2>${data.bringTitle}</h2>
        <ul class="bring-list">${data.bring
          .map((x, i) => `<li><span class="num">0${i + 1}</span><span>${x}</span></li>`)
          .join('')}</ul>
      </article>`
          : ''
      }
    </div>
    <aside class="detail-aside">
      ${
        id === 'visa-emirates-id'
          ? `          <figure class="detail-photo image-reveal image-reveal--right">
        <picture>
          <source srcset="/assets/photography/qaaf-business-meeting-800.webp 800w, /assets/photography/qaaf-business-meeting.webp 1600w" sizes="(max-width: 760px) calc(100vw - 40px), 520px" type="image/webp">
          <img src="/assets/photography/qaaf-business-meeting.jpg"
            width="1600" height="1067" loading="lazy"
            alt="${lang === 'ar'
              ? 'مهنيان يناقشان المستندات خلال اجتماع مكتبي'
              : 'Professionals discussing documents during an office meeting'}">
        </picture>
      </figure>`
          : ''
      }
      <div class="aside-card">
        <h2>${t.footer.contactTitle}</h2>
        <ul class="aside-contact">
          <li>${icon('phone')}<a href="tel:${site.phoneLandlineHref}" dir="ltr">${site.phoneLandline}</a></li>
          <li>${icon('whatsapp')}<a href="${wa()}" target="_blank" rel="noopener noreferrer" dir="ltr" aria-label="${t.ui.chatOnWhatsApp}">${site.phoneMobile}</a></li>
          <li>${icon('pin')}<span>${t.about.facts[6][1]}</span></li>
          <li>${icon('clock')}<span>${t.contact.hours[0][0]} ${t.contact.hours[0][1]}</span></li>
        </ul>
      </div>
    </aside>
  </div>
</section>

${faqBlock(t, data.faq)}
${ctaBand(t, lang)}
`;

export const visa = (lang, t) => detailPage(lang, t, t.visa, 'visa-emirates-id');
export const business = (lang, t) => detailPage(lang, t, t.business, 'business-setup');
export const attestation = (lang, t) => detailPage(lang, t, t.attestation, 'attestation');

/* ------------------------------------------------------------------ deira */

export const deira = (lang, t) => `
${breadcrumbs(lang, t, 'typing-centre-deira')}
<section class="page-head">
  <div class="wrap narrow">
    <p class="eyebrow">${t.deira.eyebrow}</p>
    <h1>${t.deira.h1}</h1>
    <p class="lede">${t.deira.lede}</p>
    <div class="btn-row">
      <a class="btn btn-primary" href="${site.maps}" target="_blank" rel="noopener">${icon(
        'pin',
        'ico ico-sm',
      )}${t.ui.directions}</a>
      <a class="btn btn-ghost" href="${wa(
        lang === 'ar' ? 'مرحباً قاف، أين مكتبكم بالضبط؟' : 'Hello Qaaf, where exactly is your office?',
      )}" target="_blank" rel="noopener">${t.ui.talkToUs}</a>
    </div>
  </div>
</section>

<section class="points">
  <div class="wrap point-grid">
    ${t.deira.points
      .map(
        (p, i) => `
    <article class="point">
      <span class="point-no">0${i + 1}</span>
      <h2>${p.title}</h2>
      <p>${p.body}</p>
    </article>`,
      )
      .join('')}
  </div>
</section>

<section class="areas">
  <div class="wrap">
    ${sectionHead('', t.deira.areasTitle)}
    <ul class="chip-row">${t.deira.areas.map((a) => `<li>${a}</li>`).join('')}</ul>
  </div>
</section>

<section class="local">
  <div class="wrap local-grid">
    <div>
      <h2>${t.deira.localTitle}</h2>
      <p>${t.deira.localBody}</p>
    </div>
    <ul class="check-list big">${t.deira.localList
      .map((x) => `<li>${icon('check', 'ico ico-sm')}<span>${x}</span></li>`)
      .join('')}</ul>
  </div>
</section>

${visitBlock(t, lang)}
${faqBlock(t, t.deira.faq)}
${ctaBand(t, lang)}
`;

/* ------------------------------------------------------------------ about */

export const about = (lang, t) => `
${breadcrumbs(lang, t, 'about')}
${photoPageHead('about', `
    <p class="eyebrow">${t.about.eyebrow}</p>
    <h1>${t.about.h1}</h1>
    <p class="lede">${t.about.lede}</p>
`)}

<section class="story">
  <div class="wrap story-grid">
    <figure class="story-photo image-reveal image-reveal--left">
      <picture>
        <source srcset="/assets/photography/qaaf-client-consultation-800.webp 800w, /assets/photography/qaaf-client-consultation.webp 1600w" sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1080px) 46vw, 520px" type="image/webp">
        <img src="/assets/photography/qaaf-client-consultation.jpg"
          width="1600" height="1068" loading="lazy"
          alt="${lang === 'ar'
            ? 'مستشارون يحلون المعلومات المالية والمستندات حول مكتب'
            : 'Professionals reviewing financial information and documents around an office table'}">
      </picture>
    </figure>
    <div class="story-copy">
      <div class="story-text">
        <h2>${t.about.storyTitle}</h2>
        ${t.about.story.map((p) => `<p>${p}</p>`).join('')}
      </div>
      <div class="story-card">
        <p class="eyebrow">${t.about.factsTitle}</p>
        <dl class="facts">
          ${t.about.facts
            .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
            .join('')}
        </dl>
      </div>
    </div>
  </div>
</section>

<section class="values">
  <div class="wrap">
    ${sectionHead('', t.home.whyTitle)}
    <ul class="value-grid">
      ${t.about.values
        .map(
          (v) => `
      <li>
        <span class="service-icon">${icon('check')}</span>
        <h3>${v.title}</h3>
        <p>${v.body}</p>
      </li>`,
        )
        .join('')}
    </ul>
  </div>
</section>

${ctaBand(t, lang)}
`;

/* ---------------------------------------------------------------- contact */

export const contact = (lang, t) => `
${breadcrumbs(lang, t, 'contact')}
<section class="page-head">
  <div class="wrap narrow">
    <p class="eyebrow">${t.contact.eyebrow}</p>
    <h1>${t.contact.h1}</h1>
    <p class="lede">${t.contact.lede}</p>
  </div>
</section>

<section class="contact">
  <div class="wrap contact-grid">
    <div class="contact-info">
      <div class="contact-hours-head">
        <h2>${t.contact.hoursTitle}</h2>
        <span class="open-pill is-checking" data-open-status
          data-open="${t.ui.openNow}" data-closed="${t.ui.closedNow}"
          data-closes="${t.ui.closesAt}">${t.ui.hours}</span>
      </div>
      <table class="hours">
        <tbody>
          ${t.contact.hours.map(([d, h]) => `<tr><th scope="row">${d}</th><td>${h}</td></tr>`).join('')}
        </tbody>
      </table>
      <ul class="contact-list">
        <li>${icon('phone')}<div><span>${t.ui.phone}</span><a href="tel:${site.phoneLandlineHref}" dir="ltr">${
          site.phoneLandline
        }</a><a href="tel:${site.phoneMobileHref}" dir="ltr">${site.phoneMobile}</a></div></li>
        <li>${icon('whatsapp')}<div><span>WhatsApp</span><a href="${wa()}" target="_blank" rel="noopener" dir="ltr">${
          site.phoneMobile
        }</a></div></li>
        <li>${icon('mail')}<div><span>${t.ui.email}</span><a href="mailto:${site.email}" dir="ltr">${
          site.email
        }</a></div></li>
        <li>${icon('pin')}<div><span>${t.ui.address}</span><p>${t.about.facts[6][1]}</p></div></li>
      </ul>
      <p class="note">${t.contact.note}</p>
    </div>

    <aside class="contact-visual" aria-label="${lang === 'ar' ? 'التواصل مع فريق قاف' : 'Speak with the Qaaf team'}">
      <figure class="contact-photo image-reveal image-reveal--right">
        <picture>
            <source srcset="/assets/photography/qaaf-client-consultation-800.webp 800w, /assets/photography/qaaf-client-consultation.webp 1600w" sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1080px) 46vw, 520px" type="image/webp">
          <img src="/assets/photography/qaaf-client-consultation.jpg"
            width="1600" height="1068" loading="lazy"
            alt="${lang === 'ar'
              ? 'مهنيون يراجعون مستندات ومعلومات مالية حول مكتب'
              : 'Professionals reviewing documents and financial information around an office table'}">
        </picture>
      </figure>
      <div class="contact-assistance">
        <p class="eyebrow">${lang === 'ar' ? 'تواصل مباشر' : 'Need assistance?'}</p>
        <h2>${lang === 'ar' ? 'تحدث مع فريقنا' : 'Speak to our team'}</h2>
        <p>${lang === 'ar'
          ? 'تحدث معنا على واتساب عن متطلبات معاملتك.'
          : 'Send your document requirements to our team on WhatsApp.'}</p>
        <a class="btn btn-primary" href="${wa(
          lang === 'ar'
            ? 'مرحباً قاف، أحتاج إلى مساعدة بخصوص معاملتي.'
            : 'Hello Qaaf, I need assistance with my documents.',
        )}" target="_blank" rel="noopener noreferrer">${icon('whatsapp', 'ico ico-sm')}${
          lang === 'ar' ? 'تحدث معنا على واتساب' : 'Chat on WhatsApp'
        }</a>
      </div>
    </aside>
  </div>
</section>

<section class="contact-map">
  <div class="wrap">
    <h2>${lang === 'ar' ? 'اعثر على مكتبنا' : 'Find our office'}</h2>
    <iframe class="map wide" src="${site.mapEmbed}" loading="lazy" title="${
      lang === 'ar' ? 'موقع قاف على الخريطة' : 'Qaaf location map'
    }" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
  </div>
</section>
`;

/* ------------------------------------------------------------- appointment */

export const appointment = (lang, t) => `
${breadcrumbs(lang, t, 'appointment')}
${photoPageHead('appointment', `
    <p class="eyebrow">${t.appointment.eyebrow}</p>
    <h1>${t.appointment.h1}</h1>
    <p class="lede">${t.appointment.lede}</p>
`, 'appointment-hero')}

<section class="contact">
  <div class="wrap contact-grid">
    <div class="appointment-left">
      <figure class="appointment-photo image-reveal image-reveal--left">
        <picture>
          <source srcset="/assets/photography/qaaf-document-review-800.webp 800w, /assets/photography/qaaf-document-review.webp 1600w" sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1080px) 46vw, 520px" type="image/webp">
          <img src="/assets/photography/qaaf-document-review.jpg"
            width="1600" height="2397" loading="lazy"
            alt="${lang === 'ar'
              ? 'شخص يراجع أوراقاً ومستندات عمل حول مكتب'
              : 'A person reviewing office documents and paperwork at a table'}">
        </picture>
      </figure>
      <div class="contact-info appointment-info">
        <div class="contact-hours-head">
          <h2>${t.contact.hoursTitle}</h2>
          <span class="open-pill is-checking"
            data-open="${t.ui.openNow}" data-closed="${t.ui.closedNow}"
            data-closes="${t.ui.closesAt}" data-open-status>${t.ui.hours}</span>
        </div>
        <table class="hours">
          <tbody>
            ${t.contact.hours.map(([d, h]) => `<tr><th scope="row">${d}</th><td>${h}</td></tr>`).join('')}
          </tbody>
        </table>
        <ul class="contact-list">
          <li>${icon('pin')}<div><span>${t.ui.address}</span><p>${t.about.facts[6][1]}</p></div></li>
          <li>${icon('phone')}<div><span>${t.ui.phone}</span><a href="tel:${site.phoneLandlineHref}" dir="ltr">${site.phoneLandline}</a></div></li>
          <li>${icon('whatsapp')}<div><span>WhatsApp</span><a href="${wa()}" target="_blank" rel="noopener" dir="ltr">${site.phoneMobile}</a></div></li>
        </ul>
      </div>
    </div>

    <form class="quote-form" id="quote-form" novalidate data-wa="${site.whatsappNumber}"
      data-fallback-label="${escAttr(t.quickQuote.fallback)}"
      data-fallback-open="${escAttr(t.quickQuote.fallbackOpen)}">
      <h2>${lang === 'ar' ? 'طلب موعد زيارة' : 'Request a consultation'}</h2>
      <label>
        <span>${t.contact.formFields.name}</span>
        <input type="text" name="name" autocomplete="name" minlength="2" required aria-describedby="name-error" data-error="${escAttr(t.contact.formFields.nameError)}">
        <span class="field-error" id="name-error" role="alert" hidden></span>
      </label>
      <label>
        <span>${t.contact.formFields.phone}</span>
        <input type="tel" name="phone" autocomplete="tel" inputmode="tel" dir="ltr" required aria-describedby="phone-error" data-error="${escAttr(t.contact.formFields.phoneError)}">
        <span class="field-error" id="phone-error" role="alert" hidden></span>
      </label>
      <label>
        <span>${t.contact.formFields.service}</span>
        <select name="service" required aria-describedby="service-error" data-error="${escAttr(t.contact.formFields.serviceError)}">
          <option value="" selected disabled>${t.contact.formFields.servicePlaceholder}</option>
          ${t.contact.formOptions.map((o) => `<option value="${escAttr(o)}">${o}</option>`).join('')}
        </select>
        <span class="field-error" id="service-error" role="alert" hidden></span>
      </label>
      <label>
        <span>${t.contact.formFields.visitDate}</span>
        <input type="date" name="visitDate" aria-describedby="visit-date-error" data-error="${escAttr(t.contact.formFields.visitDateError)}">
        <span class="field-error" id="visit-date-error" role="alert" hidden></span>
      </label>
      <label>
        <span>${t.contact.formFields.visitTime}</span>
        <input type="time" name="visitTime">
      </label>
      <label>
        <span>${t.contact.formFields.message}</span>
        <textarea name="message" rows="4" placeholder="${escAttr(t.contact.formFields.messagePlaceholder)}"></textarea>
      </label>
      <button class="btn btn-primary btn-block" type="submit">${icon('whatsapp', 'ico ico-sm')}${t.contact.formFields.submit}</button>
      <p class="form-result" data-contact-result role="status" hidden>
        <span data-contact-fallback></span>
        <a data-contact-fallback-link target="_blank" rel="noopener noreferrer"></a>
      </p>
      <p class="form-note">${t.contact.formFields.visitNote} ${t.ui.formNote}</p>
    </form>
  </div>
</section>
`;

/* -------------------------------------------------------------- legal pages */

export const privacy = (lang, t) => `
${breadcrumbs(lang, t, 'privacy')}
<section class="page-head">
  <div class="wrap narrow">
    <p class="eyebrow">${lang === 'ar' ? 'مسودة للمراجعة القانونية' : 'Draft for legal review'}</p>
    <h1>${t.privacy.title}</h1>
  </div>
</section>
<section class="legal-page">
  <div class="wrap narrow">
    ${lang === 'ar' ? `
      <h2>المعلومات التي تعالجها النماذج</h2>
      <p>نماذج الموقع تبني رسالة واتساب في متصفحك. لا يخزن الموقع الاسم أو رقم الهاتف أو تفاصيل المعاملة في قاعدة بيانات.</p>
      <h2>المساعد الاختياري والاتصال بالويب هوك</h2>
      <p>المحادثات الاختيارية مع المساعد تُرسل إلى مزوّد الذكاء الاصطناعي للرد. يمكن للزائر الموافقة منفرداً على إرسال بيانات الاتصال إلى نقطة ترحيل يملكها المكتب؛ لا يُرسل هذا الاقتراح دون موافقة واضحة.</p>
      <h2>الخدمات الخارجية والملفات الحساسة</h2>
      <p>روابط واتساب، خرائط جوجل، واتساب وعناوين البريد تتبع ممارسات الخصوصية الخاصة بها. لا ترسل أرقام الجواز أو الهوية أو كلمات المرور أو رموز OTP أو صور المستندات عبر رسائل المساعد العامة.</p>
    ` : `
      <h2>Information handled by website forms</h2>
      <p>The website forms prepare a WhatsApp message in your browser. This website does not store names, phone numbers or transaction details in a database.</p>
      <h2>Optional AI assistance and lead forwarding</h2>
      <p>Optional assistant conversations are sent to the configured AI provider to generate a reply. A visitor may separately opt in to sending contact details to the office relay. No lead is forwarded without explicit consent.</p>
      <h2>External services and sensitive documents</h2>
      <p>WhatsApp, Google Maps, email and other external services apply their own privacy practices. Do not send passport or Emirates ID numbers, OTPs, passwords or document images through the general assistant conversation.</p>
    `}
  </div>
</section>
`;

export const terms = (lang, t) => `
${breadcrumbs(lang, t, 'terms')}
<section class="page-head">
  <div class="wrap narrow">
    <p class="eyebrow">${lang === 'ar' ? 'مسودة للمراجعة القانونية' : 'Draft for legal review'}</p>
    <h1>${t.terms.title}</h1>
  </div>
</section>
<section class="legal-page">
  <div class="wrap narrow">
    ${lang === 'ar' ? `
      <h2>دور قاف</h2>
      <p>قاف مركز مرخّص لتخليص المعاملات والطباعة، وليس جهة حكومية. الموافقات والأوقات والرسوم الحكومية تخضع للجهة المختصة والنظام المعمول به.</p>
      <h2>طلبات الاستشارة والحضور</h2>
      <p>طلبات التاريخ والوقت استفسارات وليست حجوزات مؤكدة. سيتم تأكيد التوفر والرسوم والخطوات عبر واتساب أو الهاتف قبل البدء.</p>
      <h2>المعلومات العامة</h2>
      <p>المعلومات العامة مخصصة للإرشاد وقد تتغير بحسب المتطلبات الرسمية. يجب تأكيد المستندات والرسوم قبل تقديم المعاملة.</p>
    ` : `
      <h2>Qaaf's role</h2>
      <p>Qaaf is a licensed documents-clearing and typing centre, not a government body. Approval, official timelines and government fees remain subject to the relevant authority and applicable rules.</p>
      <h2>Consultation requests and visits</h2>
      <p>A preferred date or time is a request, not a confirmed appointment. Availability, fees and the required process must be confirmed by WhatsApp or phone before proceeding.</p>
      <h2>General information</h2>
      <p>Website guidance may change when official requirements change. Documents and fees should be confirmed before submission.</p>
    `}
  </div>
</section>
`;

/* ------------------------------------------------------------------- 404 */

export const notFound = (lang, t) => `
<section class="page-head">
  <div class="wrap narrow">
    <p class="eyebrow">404</p>
    <h1>${t.notFound.h1}</h1>
    <p class="lede">${t.notFound.body}</p>
    <div class="btn-row">
      <a class="btn btn-primary" href="${href('index', lang, lang)}">${t.ui.backHome}</a>
      <a class="btn btn-ghost" href="${href('services', lang, lang)}">${t.ui.allServices}</a>
    </div>
  </div>
</section>
`;
