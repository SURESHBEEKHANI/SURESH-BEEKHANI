
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// ─── Types ──────────────────────────────────────────────────────────────────────
interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  noIndex?: boolean;
  locale?: string;
  alternateLocales?: string[];
  schemaType?:
    | 'Organization'
    | 'WebPage'
    | 'Article'
    | 'Service'
    | 'Product'
    | 'FAQPage'
    | 'Person';
  faqItems?: { question: string; answer: string }[];
  breadcrumbs?: { name: string; url: string }[];
  serviceDetails?: {
    name: string;
    description: string;
    provider?: string;
  };
}

// ─── Constants ──────────────────────────────────────────────────────────────────
const SITE_NAME = 'Velnix Solutions';
const BASE_URL = 'https://velnixsolutions.com';
const DEFAULT_IMAGE = `${BASE_URL}/image/preview.png`;

const BRAND_TAGLINE =
  'Building Intelligence. Accelerating Ambition with AI.';

const DEFAULT_DESCRIPTION =
  'Velnix Solutions is an AI-native technology company building intelligent software, custom AI systems, and automation solutions that help businesses solve complex challenges, streamline operations, and accelerate growth.';

const DEFAULT_KEYWORDS = [
  'AI workflow automation',
  'AI automation',
  'business workflow automation',
  'AI implementation',
  'business process automation',
  'Intelligent Automation',
  'AI consulting',
  'AI strategy',
  'Agentic AI Systems',
  'Custom AI Engineering',
  'Conversational AI Solutions',
  'AI Product Engineering',
  'Data Intelligence & Engineering',
  'Custom Software Engineering',
  'Cloud & Platform Engineering',
  'Digital Product Development',
  'Product Design & Experience',
  'Software Transformation & Modernization',
  'AI agents',
  'custom AI solutions',
  'intelligent workflow automation',
  'AI integration',
  'machine learning',
  'generative AI',
  'conversational AI',
  'computer vision',
  'natural language processing',
  'custom software engineering',
  'Velnix Solutions',
].join(', ');

const TWITTER_HANDLE = '@VelnixSolutions';
const THEME_COLOR = '#050505';

// ─── Route-Specific SEO Defaults ────────────────────────────────────────────────
const ROUTE_SEO: Record<string, Partial<SEOProps>> = {
  '/': {
    title: 'AI Strategy & Intelligent Automation for businesses | Velnix Solutions',
    description:
      'Become AI-native without costly mistakes. Velnix helps businesses identify high-value AI opportunities, eliminate repetitive manual work, and deploy reliable automation systems that save time, reduce costs, and deliver measurable results.',
    keywords: DEFAULT_KEYWORDS,
    schemaType: 'Organization',
  },

  '/about': {
    title: 'About Velnix Solutions | Practical AI for businesses',
    description:
      'Discover how Velnix Solutions helps growing businesses simplify operations, automate repetitive workflows, and implement reliable AI systems built around real business needs.',
    keywords:
      'about Velnix Solutions, practical AI, business automation, AI implementation, business workflow automation, AI consulting',
    schemaType: 'WebPage',
  },

  '/contact': {
    title: 'Contact Velnix Solutions | AI Strategy & Intelligent Automation',
    description:
      'Identify where AI can create measurable value for your business. Contact Velnix Solutions to discuss workflow automation, AI implementation, custom AI systems, and your next steps.',
    keywords:
      'contact Velnix Solutions, AI strategy, AI consultation, workflow automation, business AI implementation, AI roadmap',
    schemaType: 'WebPage',
  },

  '/careers': {
    title: 'Careers at Velnix Solutions | AI & Software Engineering',
    description:
      'Join Velnix Solutions and help build practical AI systems, intelligent automation workflows, and software that solves real business problems.',
    keywords:
      'Velnix careers, AI careers, machine learning jobs, AI engineering, software engineering, AI automation jobs',
    schemaType: 'WebPage',
  },

  '/cookie-policy': {
    title: 'Cookie Policy | Velnix Solutions',
    description:
      'Read how Velnix Solutions uses cookies and similar technologies on this website.',
    schemaType: 'WebPage',
  },

  '/portfolio': {
    title: 'AI Engineering & Intelligent Automation Projects | Velnix Solutions',
    description:
      'Explore Velnix Solutions projects in Agentic AI Systems, Intelligent Automation, machine learning, Conversational AI Solutions, computer vision, and Custom Software Engineering.',
    keywords:
      'AI portfolio, intelligent automation projects, AI case studies, Agentic AI Systems, machine learning portfolio, workflow automation, Custom AI Engineering',
    schemaType: 'WebPage',
  },

  '/work': {
    title: 'Our Work | AI & Digital Product Projects | Velnix Solutions',
    description:
      'Explore Velnix Solutions work across legal technology, healthcare, education, commerce, fintech, and real estate. Filter projects by category.',
    keywords:
      'Velnix work, AI projects, legal technology, healthcare technology, EdTech, e-commerce, fintech, real estate',
    schemaType: 'WebPage',
  },

  '/solutions': {
    title: 'AI Solutions for Every Industry | Velnix Solutions',
    description:
      'Explore Velnix Solutions categories in legal technology, healthcare, education, commerce, finance, and real estate.',
    keywords:
      'AI solutions, LegalTech, healthcare technology, EdTech, e-commerce, fintech, real estate technology',
    schemaType: 'WebPage',
  },

  '/blogs': {
    title: 'Intelligent Automation & Agentic AI Systems Insights | Velnix Solutions',
    description:
      'Explore practical insights on AI implementation, intelligent workflow automation, Agentic AI Systems, machine learning, generative AI, and building reliable intelligent systems.',
    keywords:
      'AI automation blog, Agentic AI blog, AI implementation, business automation, machine learning, generative AI, AI engineering',
    schemaType: 'WebPage',
  },

  '/privacy-policy': {
    title: 'Privacy Policy | Velnix Solutions',
    description:
      'Read the Velnix Solutions privacy policy to understand how we collect, use, and protect your personal data.',
    noIndex: false,
    schemaType: 'WebPage',
  },

  '/terms-and-conditions': {
    title: 'Terms & Conditions | Velnix Solutions',
    description:
      'Review the terms and conditions for using Velnix Solutions services and website.',
    noIndex: false,
    schemaType: 'WebPage',
  },

  // ── Core Services ─────────────────────────────────────────────────────────────

  '/custom-ai-engineering': {
    title: 'Custom AI Engineering | Velnix Solutions',
    description:
      'Engineer production-ready AI systems around your workflows, from AI agents and generative AI applications to machine learning models and integrations.',
    keywords:
      'custom AI engineering, AI engineering services, AI agents, generative AI, machine learning, AI integrations',
    schemaType: 'Service',
  },

  '/intelligent-automation': {
    title: 'Intelligent Automation | Velnix Solutions',
    description:
      'Automate repetitive workflows, connect business tools, and reduce manual work with intelligent automation designed around measurable outcomes.',
    keywords:
      'intelligent automation, AI workflow automation, business process automation, workflow integration, business automation',
    schemaType: 'Service',
  },

  '/ai-strategy': {
    title: 'AI Strategy & Consulting | Velnix Solutions',
    description:
      'Build a practical AI strategy with Velnix Solutions. Identify AI opportunities, assess business readiness, prioritize use cases, and develop a roadmap for intelligent business transformation.',
    keywords:
      'AI strategy services, AI strategy consulting, AI opportunity assessment, AI roadmap, AI use case prioritization, AI transformation consulting',
    schemaType: 'Service',
  },

  '/conversational-ai-solutions': {
    title: 'Conversational AI Solutions | Velnix Solutions',
    description:
      'Build conversational AI assistants and chatbots that answer questions, support customers, and connect securely with your business systems.',
    keywords:
      'conversational AI solutions, AI chatbots, business chatbots, AI assistants, NLP chatbot, generative AI chatbot',
    schemaType: 'Service',
  },

  '/data-intelligence-engineering': {
    title: 'Data Intelligence & Engineering | Velnix Solutions',
    description:
      'Connect business data to clear decisions with data engineering, analytics, business intelligence, predictive modeling, and AI-powered insight.',
    keywords:
      'data intelligence and engineering, data engineering, predictive analytics, business intelligence, machine learning, document intelligence',
    schemaType: 'Service',
  },

  '/ai-product-engineering': {
    title: 'AI Product Engineering | Velnix Solutions',
    description:
      'Validate product opportunities and engineer focused AI products, from discovery and prototyping through MVP launch and evidence-led iteration.',
    keywords:
      'AI product engineering, AI product development, AI prototyping, MVP engineering, product discovery, AI architecture',
    schemaType: 'Service',
  },

  '/digital-product-development': {
    title: 'Digital Product Development | Velnix Solutions',
    description:
      'Design and build responsive web and mobile products with scalable architecture, practical integrations, and user-focused functionality.',
    keywords:
      'digital product development, web and mobile development, web applications, mobile apps, product engineering, scalable software',
    schemaType: 'Service',
  },

  '/cloud-platform-engineering': {
    title: 'Cloud & Platform Engineering | Velnix Solutions',
    description:
      'Design, migrate, and operate secure cloud platforms with infrastructure as code, CI/CD, containers, observability, and recovery practices.',
    keywords:
      'cloud and platform engineering, cloud architecture, cloud migration, infrastructure as code, CI/CD, DevOps, Kubernetes, observability',
    schemaType: 'Service',
  },

  '/custom-software-engineering': {
    title: 'Custom Software Engineering | Velnix Solutions',
    description:
      'Engineer business software that connects your tools, simplifies workflows, automates manual processes, and supports your operational needs.',
    keywords:
      'custom software engineering, business software, workflow software, software integration, AI-powered software, bespoke software',
    schemaType: 'Service',
  },

  '/agentic-ai-systems': {
    title: 'Agentic AI Systems | Velnix Solutions',
    description:
      'Build AI agents that use tools, retrieve information, follow defined workflows, and complete multi-step business tasks with appropriate guardrails and human oversight.',
    keywords:
      'Agentic AI Systems, AI agents, autonomous AI agents, multi-agent systems, AI workflow automation, intelligent agents',
    schemaType: 'Service',
  },

  '/product-design-experience': {
    title: 'Product Design & Experience | Velnix Solutions',
    description:
      'Shape useful digital products through user research, interaction design, prototyping, and accessible experiences aligned with business goals.',
    keywords:
      'product design and experience, UX design, UI design, user research, product prototyping, design systems',
    schemaType: 'Service',
  },

  '/software-transformation-modernization': {
    title: 'Software Transformation & Modernization | Velnix Solutions',
    description:
      'Modernize legacy software with practical architecture, cloud migration, refactoring, and staged delivery that protects business continuity.',
    keywords:
      'software transformation and modernization, legacy modernization, software refactoring, cloud migration, application modernization',
    schemaType: 'Service',
  },

};

// ─── Known Routes ───────────────────────────────────────────────────────────────
const KNOWN_ROUTES = new Set([
  ...Object.keys(ROUTE_SEO),
  '/blog-admin',
]);

// ─── Helpers ────────────────────────────────────────────────────────────────────
const SERVICE_ROUTE_NAMES: Record<string, string> = {
  '/ai-strategy': 'AI Strategy',
  '/agentic-ai-systems': 'Agentic AI Systems',
  '/intelligent-automation': 'Intelligent Automation',
  '/custom-ai-engineering': 'Custom AI Engineering',
  '/conversational-ai-solutions': 'Conversational AI Solutions',
  '/ai-product-engineering': 'AI Product Engineering',
  '/data-intelligence-engineering': 'Data Intelligence & Engineering',
  '/custom-software-engineering': 'Custom Software Engineering',
  '/cloud-platform-engineering': 'Cloud & Platform Engineering',
  '/digital-product-development': 'Digital Product Development',
  '/product-design-experience': 'Product Design & Experience',
  '/software-transformation-modernization': 'Software Transformation & Modernization',
};

function humanizePath(pathname: string) {
  const serviceName = SERVICE_ROUTE_NAMES[pathname];
  if (serviceName) return serviceName;

  return (
    pathname
      .split('/')
      .filter(Boolean)
      .join(' ')
      .replace(/-/g, ' ')
      .replace(/\b\w/g, (character) => character.toUpperCase()) ||
    'Home'
  );
}

// ─── Schema Generators ──────────────────────────────────────────────────────────

function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${BASE_URL}/#organization`,
    name: SITE_NAME,
    url: `${BASE_URL}/`,
    logo: `${BASE_URL}/image/logo/logo1.avif`,
    description: DEFAULT_DESCRIPTION,
    slogan: BRAND_TAGLINE,
    foundingDate: '2025',

    knowsAbout: [
      'AI Workflow Automation',
      'AI Implementation for businesses',
      'Business Process Automation',
      'Agentic AI Systems',
      'AI Agents',
      'AI Strategy and Consulting',
      'AI Opportunity Assessment',
      'Intelligent Workflow Automation',
      'Business Systems Integration',
      'Generative AI',
      'Machine Learning',
      'Conversational AI Solutions',
      'Natural Language Processing',
      'Computer Vision',
      'Data Intelligence',
      'Custom AI Software',
      'Custom Software Engineering',
      'Intelligent Automation',
      'Custom AI Engineering',
      'AI Product Engineering',
      'Data Intelligence & Engineering',
      'Cloud & Platform Engineering',
      'Digital Product Development',
      'Product Design & Experience',
      'Software Transformation & Modernization',
      'Operational Efficiency',
      'Digital Transformation',
    ],

    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+92-335-131-2852',
      contactType: 'customer service',
      email: 'velnixsolutions@gmail.com',
      areaServed: ['US', 'GB', 'AE', 'PK'],
      availableLanguage: ['English'],
    },

    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Karachi',
      addressCountry: 'PK',
    },

    sameAs: [
      'https://www.facebook.com/VelnixSolutions',
      'https://www.linkedin.com/company/velnixsolutions/',
      'https://x.com/VelnixSolutions',
      'https://www.instagram.com/velnixsolutions/',
    ],
  };
}

function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    url: `${BASE_URL}/`,
    name: SITE_NAME,

    description:
      'Velnix Solutions helps businesses identify valuable AI opportunities, automate repetitive business workflows, and deploy reliable AI systems that improve operational efficiency and deliver measurable results.',

    publisher: {
      '@id': `${BASE_URL}/#organization`,
    },
  };
}

function generateWebPageSchema(
  title: string,
  description: string,
  url: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    name: title,
    description,
    url,

    isPartOf: {
      '@id': `${BASE_URL}/#website`,
    },

    about: {
      '@id': `${BASE_URL}/#organization`,
    },

    publisher: {
      '@id': `${BASE_URL}/#organization`,
    },
  };
}

function generateServiceSchema(
  title: string,
  description: string,
  url: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title,
    description,
    url,

    provider: {
      '@id': `${BASE_URL}/#organization`,
    },

    areaServed: {
      '@type': 'Place',
      name: 'Worldwide',
    },
  };
}

function generateArticleSchema(
  title: string,
  description: string,
  url: string,
  image: string,
  publishedTime?: string,
  modifiedTime?: string,
  author?: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url,
    image,

    ...(publishedTime ? { datePublished: publishedTime } : {}),
    ...(modifiedTime
      ? { dateModified: modifiedTime }
      : publishedTime
        ? { dateModified: publishedTime }
        : {}),

    author: {
      '@type': 'Person',
      name: author || SITE_NAME,
    },

    publisher: {
      '@id': `${BASE_URL}/#organization`,
    },
  };
}

function generateFAQSchema(
  items: { question: string; answer: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',

    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,

      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

function generateBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',

    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,

      item: item.url.startsWith('http')
        ? item.url
        : `${BASE_URL}${item.url}`,
    })),
  };
}

// ─── Meta Helper ────────────────────────────────────────────────────────────────
function upsertMeta(
  attribute: 'name' | 'property',
  key: string,
  content: string
) {
  let el = document.querySelector(
    `meta[${attribute}="${key}"]`
  );

  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }

  el.setAttribute('content', content);
}

// ─── Link Helper ────────────────────────────────────────────────────────────────
function upsertLink(
  rel: string,
  href: string,
  attrs?: Record<string, string>
) {
  const selector = attrs
    ? `link[rel="${rel}"][hreflang="${attrs.hreflang || ''}"]`
    : `link[rel="${rel}"]`;

  let el = document.querySelector(
    selector
  ) as HTMLLinkElement | null;

  if (!el) {
    el = document.createElement('link');
    el.rel = rel;

    if (attrs) {
      Object.entries(attrs).forEach(([key, value]) => {
        el!.setAttribute(key, value);
      });
    }

    document.head.appendChild(el);
  }

  el.href = href;
}

// ─── JSON-LD Helper ─────────────────────────────────────────────────────────────
function upsertJsonLd(id: string, data: object) {
  let el = document.getElementById(
    id
  ) as HTMLScriptElement | null;

  if (!el) {
    el = document.createElement('script');
    el.id = id;
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }

  el.textContent = JSON.stringify(data);
}

// ─── SEO Component ──────────────────────────────────────────────────────────────
/**
 * SEO component for Velnix Solutions.
 *
 * Primary positioning:
 * Practical AI deployment and workflow automation for businesses.
 *
 * Brand tagline:
 * Practical AI. Measurable Business Results.
 *
 * Features:
 * - Route-specific titles and descriptions
 * - Keywords and robots directives
 * - Open Graph and Twitter/X metadata
 * - Canonical URLs and hreflang
 * - Organization, website, page, and service schemas
 * - Article, FAQ, and breadcrumb schemas
 */
export const SEO = ({
  title,
  description,
  keywords,
  image,
  url,
  type = 'website',
  author,
  publishedTime,
  modifiedTime,
  section,
  noIndex = false,
  locale = 'en_US',
  alternateLocales,
  schemaType,
  faqItems,
  breadcrumbs,
}: SEOProps) => {
  const location = useLocation();
  const pathname = location.pathname;

  // ── Route defaults ──
  const routeDefaults = ROUTE_SEO[pathname] || {};
  const routeLabel = humanizePath(pathname);

  // ── Resolved values ──
  const resolvedTitle =
    title ||
    routeDefaults.title ||
    `${routeLabel} | ${SITE_NAME}`;

  const resolvedDesc =
    description ||
    routeDefaults.description ||
    `${routeLabel} from ${SITE_NAME}. We help businesses automate repetitive workflows, implement practical AI solutions, and improve business operations.`;

  const resolvedKeywords =
    keywords ||
    routeDefaults.keywords ||
    DEFAULT_KEYWORDS;

  const resolvedImage = image || DEFAULT_IMAGE;
  const resolvedUrl = url || `${BASE_URL}${pathname}`;

  const resolvedSchema =
    schemaType ||
    routeDefaults.schemaType ||
    'WebPage';

  const resolvedNoIndex =
    noIndex ||
    routeDefaults.noIndex ||
    !KNOWN_ROUTES.has(pathname) ||
    pathname === '/blog-admin';

  const fullTitle = resolvedTitle.includes(SITE_NAME)
    ? resolvedTitle
    : `${resolvedTitle} | ${SITE_NAME}`;

  useEffect(() => {
    // ── Document title ──
    document.title = fullTitle;

    // ── Primary metadata ──
    upsertMeta('name', 'title', fullTitle);
    upsertMeta('name', 'description', resolvedDesc);
    upsertMeta('name', 'keywords', resolvedKeywords);
    upsertMeta('name', 'author', author || SITE_NAME);

    upsertMeta(
      'name',
      'robots',
      resolvedNoIndex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );

    upsertMeta('name', 'theme-color', THEME_COLOR);
    upsertMeta('name', 'generator', 'Vite + React');

    // ── Open Graph ──
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:url', resolvedUrl);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', resolvedDesc);
    upsertMeta('property', 'og:image', resolvedImage);
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');
    upsertMeta('property', 'og:image:alt', fullTitle);
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:locale', locale);

    // Remove stale alternate locale tags before adding current ones.
    document
      .querySelectorAll('meta[property="og:locale:alternate"]')
      .forEach((el) => el.remove());

    alternateLocales?.forEach((loc) => {
      upsertMeta('property', 'og:locale:alternate', loc);
    });

    // ── Article metadata ──
    const articleMeta = [
      'article:published_time',
      'article:modified_time',
      'article:author',
      'article:section',
    ];

    articleMeta.forEach((key) => {
      const el = document.querySelector(
        `meta[property="${key}"]`
      );
      el?.remove();
    });

    if (type === 'article') {
      if (publishedTime) {
        upsertMeta(
          'property',
          'article:published_time',
          publishedTime
        );
      }

      if (modifiedTime) {
        upsertMeta(
          'property',
          'article:modified_time',
          modifiedTime
        );
      }

      if (author) {
        upsertMeta('property', 'article:author', author);
      }

      if (section) {
        upsertMeta('property', 'article:section', section);
      }
    }

    // ── Twitter / X ──
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:site', TWITTER_HANDLE);
    upsertMeta('name', 'twitter:creator', TWITTER_HANDLE);
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', resolvedDesc);
    upsertMeta('name', 'twitter:image', resolvedImage);
    upsertMeta('name', 'twitter:image:alt', fullTitle);

    // ── Canonical URL ──
    upsertLink('canonical', resolvedUrl);

    // ── Hreflang ──
    upsertLink('alternate', resolvedUrl, { hreflang: 'en' });
    upsertLink('alternate', resolvedUrl, {
      hreflang: 'x-default',
    });

    // ── Remove static schema ──
    document.getElementById('schema-static')?.remove();

    // ── Clear schemas from the previous route ──
    [
      'schema-organization',
      'schema-website',
      'schema-page',
      'schema-faq',
      'schema-breadcrumb',
    ].forEach((id) => {
      document.getElementById(id)?.remove();
    });

    // ── Homepage structured data ──
    if (pathname === '/') {
      upsertJsonLd(
        'schema-organization',
        generateOrganizationSchema()
      );

      upsertJsonLd(
        'schema-website',
        generateWebSiteSchema()
      );

      const homepageFAQs = faqItems?.length
        ? faqItems
        : [
            {
              question: 'What does Velnix Solutions do?',
              answer:
                'Velnix Solutions helps small and medium-sized businesses identify high-value AI opportunities, automate repetitive workflows, integrate business systems, and deploy reliable AI solutions that save time and improve operational efficiency.',
            },
            {
              question: 'What is Agentic AI?',
              answer:
                'Agentic AI describes AI systems designed to pursue defined goals, plan actions, use connected tools, and complete multi-step tasks within configured permissions and safeguards.',
            },
            {
              question: 'How can AI automation help my business?',
              answer:
                'AI automation can reduce repetitive manual work, process business documents, connect disconnected tools, streamline administrative workflows, and help teams spend more time on higher-value activities.',
            },
            {
              question: 'How do we identify the right AI opportunities?',
              answer:
                'Start by examining repetitive, rule-based workflows, the tools involved, the time required, the cost of errors, and the expected business value. Prioritize opportunities with clear success measures before building a solution.',
            },
            {
              question: 'What technologies does Velnix use?',
              answer:
                'Velnix works with AI agents, generative AI, machine learning, conversational AI, computer vision, natural language processing, workflow automation, system integrations, and custom software development.',
            },
          ];

      upsertJsonLd(
        'schema-faq',
        generateFAQSchema(homepageFAQs)
      );
    } else {
      // ── Non-homepage structured data ──
      switch (resolvedSchema) {
        case 'Organization':
          upsertJsonLd(
            'schema-page',
            generateOrganizationSchema()
          );
          break;

        case 'Service':
          upsertJsonLd(
            'schema-page',
            generateServiceSchema(
              fullTitle,
              resolvedDesc,
              resolvedUrl
            )
          );
          break;

        case 'Article':
          upsertJsonLd(
            'schema-page',
            generateArticleSchema(
              fullTitle,
              resolvedDesc,
              resolvedUrl,
              resolvedImage,
              publishedTime,
              modifiedTime,
              author
            )
          );
          break;

        case 'FAQPage':
          if (faqItems?.length) {
            upsertJsonLd(
              'schema-page',
              generateFAQSchema(faqItems)
            );
          }
          break;

        case 'Person':
          upsertJsonLd('schema-page', {
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: author || 'Suresh Beekhani',
            url: resolvedUrl,
            worksFor: {
              '@id': `${BASE_URL}/#organization`,
            },
          });
          break;

        case 'Product':
          upsertJsonLd('schema-page', {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: fullTitle,
            description: resolvedDesc,
            url: resolvedUrl,
            image: resolvedImage,
            brand: {
              '@type': 'Brand',
              name: SITE_NAME,
            },
          });
          break;

        case 'WebPage':
        default:
          upsertJsonLd(
            'schema-page',
            generateWebPageSchema(
              fullTitle,
              resolvedDesc,
              resolvedUrl
            )
          );
          break;
      }

      if (faqItems?.length && resolvedSchema !== 'FAQPage') {
        upsertJsonLd(
          'schema-faq',
          generateFAQSchema(faqItems)
        );
      }
    }

    // ── Breadcrumb structured data ──
    if (breadcrumbs?.length) {
      upsertJsonLd(
        'schema-breadcrumb',
        generateBreadcrumbSchema(breadcrumbs)
      );
    } else if (pathname !== '/') {
      const segments = pathname.split('/').filter(Boolean);

      const autoBreadcrumbs = [
        {
          name: 'Home',
          url: '/',
        },
      ];

      let currentPath = '';

      segments.forEach((segment) => {
        currentPath += `/${segment}`;

        autoBreadcrumbs.push({
          name: SERVICE_ROUTE_NAMES[currentPath] || segment
            .replace(/-/g, ' ')
            .replace(/\b\w/g, (character) =>
              character.toUpperCase()
            ),
          url: currentPath,
        });
      });

      upsertJsonLd(
        'schema-breadcrumb',
        generateBreadcrumbSchema(autoBreadcrumbs)
      );
    }
  }, [
    fullTitle,
    resolvedDesc,
    resolvedKeywords,
    resolvedImage,
    resolvedUrl,
    type,
    pathname,
    locale,
    resolvedNoIndex,
    resolvedSchema,
    author,
    publishedTime,
    modifiedTime,
    section,
    alternateLocales,
    faqItems,
    breadcrumbs,
  ]);

  return null;
};