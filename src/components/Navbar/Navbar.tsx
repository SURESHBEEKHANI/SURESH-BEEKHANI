import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Mail,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from 'motion/react';
import { useLocation, Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import {
  HoverMotion,
  MOTION_COLORS,
  MOTION_DURATION,
  MOTION_EASING,
} from '@/components/animations';

// ─────────────────────────────────────────────────────────────────────────────
// BRAND TOKENS (Velnix Locked Color System)
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  black: MOTION_COLORS.richBlack,
  graphite: MOTION_COLORS.graphite,
  white: MOTION_COLORS.white,
  lime: MOTION_COLORS.lime,
  secondary: MOTION_COLORS.secondaryText,
  green: '#7DCC00',
  la: (o: number) => `rgba(182, 255, 0, ${o})`,
  ga: (o: number) => `rgba(125, 204, 0, ${o})`,
  wa: (o: number) => `rgba(255, 255, 255, ${o})`,
};

// ─────────────────────────────────────────────────────────────────────────────
// NAVIGATION DATA (PRESERVED ROUTES)
// ─────────────────────────────────────────────────────────────────────────────
interface NavItem {
  label: string;
  href: string;
  desc?: string;
  icon?: LucideIcon;
}
interface NavGroup {
  label: string;
  href?: string;
  items?: NavItem[];
}

const NAV: NavGroup[] = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'About',
    href: '/about',
  },
  {
    label: 'Services',
    items: [
      { label: 'AI Audit', href: '/ai-audit' },
      { label: 'Agentic AI', href: '/agentic-ai' },
      { label: 'AI Automation', href: '/ai-automation' },
      { label: 'AI Development', href: '/ai-development' },
      { label: 'Conversational AI', href: '/ai-chatbot-development' },
      { label: 'AI-Native MVP Development', href: '/ai-native-mvp' },
      { label: 'Data Science & Intelligence', href: '/data-science-intelligence' },
      { label: 'Custom Software', href: '/custom-software-development' },
      { label: 'Cloud Infrastructure', href: '/cloud-infrastructure' },
      { label: 'Web & Mobile Development', href: '/web-development' },
      { label: 'UI/UX & Product Design', href: '/ui-ux-design' },
      { label: 'Software Modernization', href: '/software-modernization' },
    ],
  },
  {
    label: 'Work',
    href: '/Portfolio',
  },
  {
    label: 'Blog',
    href: '/blogs',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────
const chunk = <T,>(arr: T[], size: number): T[][] => {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
};

// ─────────────────────────────────────────────────────────────────────────────
// DESKTOP DROPDOWN
// ─────────────────────────────────────────────────────────────────────────────
const DesktopDropdown = ({
  items,
  variant,
  columns,
  activeHref,
  shouldReduce,
  onSelect,
}: {
  items: NavItem[];
  variant: 'solutions' | 'simple';
  columns?: number;
  activeHref?: string;
  shouldReduce: boolean;
  onSelect: () => void;
}) => {
  const colCount = variant === 'solutions' ? (columns ?? 2) : 1;

  const columnsData =
    variant === 'solutions' && colCount === 2
      ? [
          items.slice(0, Math.ceil(items.length / 2)),
          items.slice(Math.ceil(items.length / 2)),
        ]
      : chunk(items, colCount);

  return (
    <motion.div
      role="menu"
      aria-label="Services menu"
      initial={shouldReduce ? false : { opacity: 0, y: -8, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={shouldReduce ? undefined : { opacity: 0, y: -6, scale: 0.985 }}
      transition={{
        duration: shouldReduce ? 0.01 : MOTION_DURATION.fast,
        ease: MOTION_EASING.out,
      }}
      className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3"
      style={{
        minWidth: variant === 'solutions' ? 680 : 260,
        maxWidth: 'calc(100vw - 2rem)',
      }}
    >
      <div
        className="rounded-2xl border p-3.5"
        style={{
          background: 'rgba(10, 10, 10, 0.97)',
          borderColor: C.wa(0.12),
          boxShadow: `0 24px 64px rgba(0, 0, 0, 0.65), inset 0 1px 0 ${C.wa(0.06)}`,
        }}
      >
        <div
          className="grid gap-x-4 gap-y-1"
          style={{
            gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))`,
          }}
        >
          {columnsData.map((col, ci) => (
            <div key={ci} className="flex flex-col gap-1">
              {col.map((item, index) => {
                const isActive = activeHref === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={shouldReduce ? false : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: shouldReduce
                        ? 0
                        : Math.min((ci * col.length + index) * 0.015, 0.14),
                      duration: shouldReduce ? 0.01 : 0.16,
                      ease: MOTION_EASING.out,
                    }}
                  >
                    <Link
                      to={item.href}
                      role="menuitem"
                      onClick={onSelect}
                      className={`velnix-focus-ring group flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-colors duration-150 ${
                        isActive
                          ? 'border-[#B6FF00]/30 bg-[#B6FF00]/12 text-[#B6FF00]'
                          : 'border-transparent text-white/85 hover:border-[#B6FF00]/20 hover:bg-[#B6FF00]/[0.08] hover:text-[#B6FF00]'
                      }`}
                    >
                      <span className="flex flex-col gap-0.5">
                        <span className="text-sm font-semibold leading-snug">
                          {item.label}
                        </span>
                        {item.desc && variant === 'solutions' && (
                          <span
                            className="max-w-[260px] text-xs leading-relaxed"
                            style={{ color: C.secondary }}
                          >
                            {item.desc}
                          </span>
                        )}
                      </span>
                      <ArrowUpRight
                        size={15}
                        strokeWidth={1.85}
                        aria-hidden="true"
                        className={`shrink-0 transition-transform duration-150 ${
                          isActive
                            ? 'text-[#B6FF00]'
                            : 'text-white/45 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B6FF00]'
                        }`}
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// DESKTOP NAV ITEM
// ─────────────────────────────────────────────────────────────────────────────
const DesktopNavItem = ({
  group,
  isActive,
  shouldReduce,
  currentPath,
}: {
  group: NavGroup;
  isActive: boolean;
  shouldReduce: boolean;
  currentPath: string;
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const hasDropdown = !!group.items;

  const clearCloseTimer = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const openDropdown = () => {
    clearCloseTimer();
    setOpen(true);
  };

  const scheduleCloseDropdown = () => {
    clearCloseTimer();
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpen(false);
    }, 90);
  };

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [open]);

  const handleBlurCapture = (event: React.FocusEvent<HTMLDivElement>) => {
    if (
      hasDropdown &&
      containerRef.current &&
      !containerRef.current.contains(event.relatedTarget as Node | null)
    ) {
      setOpen(false);
    }
  };

  const activeDropdownHref = group.items?.find(
    (item) => currentPath.toLowerCase() === item.href.toLowerCase()
  )?.href;

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={hasDropdown ? openDropdown : undefined}
      onMouseLeave={hasDropdown ? scheduleCloseDropdown : undefined}
      onBlurCapture={handleBlurCapture}
    >
      {hasDropdown ? (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-haspopup="menu"
          aria-expanded={open}
          className={`velnix-nav-link velnix-focus-ring relative inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold transition-colors duration-150 ${
            isActive || open
              ? 'text-[#B6FF00]'
              : 'text-white/85 hover:text-[#B6FF00]'
          }`}
          style={{ background: 'transparent', border: 'none' }}
        >
          <span>{group.label}</span>
          <motion.span
            aria-hidden="true"
            animate={{ rotate: open ? 180 : 0 }}
            transition={{
              duration: shouldReduce ? 0.01 : MOTION_DURATION.instant,
              ease: MOTION_EASING.out,
            }}
            className="inline-flex"
          >
            <ChevronDown size={13} strokeWidth={2.5} />
          </motion.span>
          {isActive && (
            <motion.span
              layoutId="velnix-nav-active-indicator"
              transition={{
                duration: shouldReduce ? 0.01 : MOTION_DURATION.fast,
                ease: MOTION_EASING.out,
              }}
              className="pointer-events-none absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full"
              style={{ background: C.lime }}
              aria-hidden="true"
            />
          )}
        </button>
      ) : (
        <Link
          to={group.href ?? '/'}
          aria-current={isActive ? 'page' : undefined}
          className={`velnix-nav-link velnix-focus-ring relative inline-flex items-center rounded-md px-3 py-2 text-sm font-semibold transition-colors duration-150 ${
            isActive ? 'text-[#B6FF00]' : 'text-white/85 hover:text-[#B6FF00]'
          }`}
        >
          <span>{group.label}</span>
          {isActive && (
            <motion.span
              layoutId="velnix-nav-active-indicator"
              transition={{
                duration: shouldReduce ? 0.01 : MOTION_DURATION.fast,
                ease: MOTION_EASING.out,
              }}
              className="pointer-events-none absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full"
              style={{ background: C.lime }}
              aria-hidden="true"
            />
          )}
        </Link>
      )}

      {hasDropdown && (
        <AnimatePresence>
          {open && (
            <DesktopDropdown
              items={group.items!}
              columns={group.label === 'Services' ? 2 : 1}
              activeHref={activeDropdownHref}
              variant={group.label === 'Services' ? 'solutions' : 'simple'}
              shouldReduce={shouldReduce}
              onSelect={() => setOpen(false)}
            />
          )}
        </AnimatePresence>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// MOBILE ACCORDION ITEM
// ─────────────────────────────────────────────────────────────────────────────
const MobileAccordion = ({
  group,
  isActive,
  currentPath,
  onNavigate,
  shouldReduce,
}: {
  group: NavGroup;
  isActive: boolean;
  currentPath: string;
  onNavigate: () => void;
  shouldReduce: boolean;
}) => {
  const [open, setOpen] = useState(isActive && !!group.items);

  if (!group.items) {
    return (
      <Link
        to={group.href ?? '/'}
        onClick={onNavigate}
        aria-current={isActive ? 'page' : undefined}
        className={`velnix-focus-ring flex items-center justify-between border-b py-4 text-lg font-bold transition-colors duration-150 ${
          isActive ? 'text-[#B6FF00]' : 'text-white hover:text-[#B6FF00]'
        }`}
        style={{ borderColor: C.wa(0.08) }}
      >
        <span>{group.label}</span>
        <ArrowRight
          size={16}
          strokeWidth={2}
          color={isActive ? C.lime : C.wa(0.35)}
          aria-hidden="true"
        />
      </Link>
    );
  }

  return (
    <div className="border-b" style={{ borderColor: C.wa(0.08) }}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="velnix-focus-ring flex w-full items-center justify-between py-4 text-left"
        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        aria-expanded={open}
      >
        <span
          className="text-lg font-bold transition-colors duration-150"
          style={{ color: open || isActive ? C.lime : C.white }}
        >
          {group.label}
        </span>
        <motion.span
          aria-hidden="true"
          animate={{ rotate: open ? 180 : 0 }}
          transition={{
            duration: shouldReduce ? 0.01 : MOTION_DURATION.fast,
            ease: MOTION_EASING.out,
          }}
          className="inline-flex"
        >
          <ChevronDown
            size={16}
            strokeWidth={2.5}
            color={open || isActive ? C.lime : C.wa(0.45)}
          />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={shouldReduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={shouldReduce ? undefined : { height: 0, opacity: 0 }}
            transition={{
              duration: shouldReduce ? 0.01 : MOTION_DURATION.fast,
              ease: MOTION_EASING.out,
            }}
            style={{ overflow: 'hidden' }}
          >
            <div className="flex flex-col gap-0.5 pb-3">
              {group.items.map((item) => {
                const Icon = item.icon;
                const itemActive =
                  currentPath.toLowerCase() === item.href.toLowerCase();
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={onNavigate}
                    aria-current={itemActive ? 'page' : undefined}
                    className={`velnix-focus-ring flex items-center gap-3 rounded-md py-2.5 pl-4 text-sm leading-6 transition-colors duration-150 ${
                      itemActive
                        ? 'text-[#B6FF00]'
                        : 'text-white/65 hover:text-[#B6FF00]'
                    }`}
                  >
                    {Icon ? (
                      <Icon
                        size={16}
                        strokeWidth={1.75}
                        color={C.lime}
                        className="shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="inline-block h-1 w-1 shrink-0 rounded-full"
                        style={{
                          background: itemActive ? C.lime : C.la(0.5),
                        }}
                      />
                    )}
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// NAVBAR CTA BUTTON
// ─────────────────────────────────────────────────────────────────────────────
const NavCTA = ({ scrolled }: { scrolled: boolean }) => {
  return (
    <HoverMotion preset="glow" liftY={-1} tapScale={0.98}>
      <a
        href="https://calendar.app.google/F63aBoA5vxJdtihj7"
        target="_blank"
        rel="noopener noreferrer"
        className="velnix-nav-link velnix-focus-ring group inline-flex items-center gap-2.5 rounded-[6px] font-inter text-[13px] font-semibold transition-colors duration-200 hover:bg-[#7DCC00]"
        style={{
          background: C.lime,
          color: C.black,
          padding: scrolled ? '0.6875rem 1.375rem' : '0.8125rem 1.375rem',
          transition:
            'background-color 0.2s ease, padding 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
          whiteSpace: 'nowrap',
        }}
        aria-label="Book a Strategy Call with Velnix Solutions"
      >
        <span>Book a Strategy Call</span>
        <ArrowRight
          size={16}
          strokeWidth={2.5}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </a>
    </HoverMotion>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// MAIN NAVBAR
// ─────────────────────────────────────────────────────────────────────────────
const Navbar = (_props: { isDark?: boolean }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduce = useReducedMotion() ?? false;
  const { pathname: currentPath } = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Scroll listener (updates state only when threshold value changes)
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = Math.max(
        window.scrollY,
        document.documentElement.scrollTop,
        document.body.scrollTop
      );
      const nextScrolled = scrollTop > 8;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  // Lock body scroll & handle Escape key when mobile menu is open
  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  // Close mobile menu when resizing to desktop breakpoint
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  const isActive = (group: NavGroup) => {
    const normalizedPath = currentPath.toLowerCase();
    if (group.href) {
      const normalizedHref = group.href.toLowerCase();
      if (normalizedHref === '/portfolio') {
        return (
          normalizedPath === '/portfolio' ||
          normalizedPath.startsWith('/portfolio/')
        );
      }
      return normalizedPath === normalizedHref;
    }
    return (
      group.items?.some((item) => normalizedPath === item.href.toLowerCase()) ??
      false
    );
  };

  return (
    <>
      <style>{`
        .velnix-nav-link { transition: color 0.18s ease; }
        @media (pointer: fine) {
          .velnix-navbar-cursor,
          .velnix-navbar-cursor * { cursor: none !important; }
        }
      `}</style>

      <motion.nav
        aria-label="Main navigation"
        className="velnix-navbar-cursor font-display"
        initial={shouldReduce ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduce ? 0.01 : MOTION_DURATION.base,
          ease: MOTION_EASING.out,
        }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background:
            scrolled || mobileOpen
              ? 'rgba(8, 8, 8, 0.94)'
              : 'transparent',
          backdropFilter:
            scrolled || mobileOpen ? 'blur(16px) saturate(160%)' : 'none',
          WebkitBackdropFilter:
            scrolled || mobileOpen ? 'blur(16px) saturate(160%)' : 'none',
          borderBottom:
            scrolled || mobileOpen
              ? `1px solid ${C.wa(0.1)}`
              : '1px solid transparent',
          boxShadow:
            scrolled || mobileOpen
              ? '0 8px 32px rgba(0, 0, 0, 0.35)'
              : 'none',
          transition:
            'background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
        }}
      >
        <div
          className="relative mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8"
          style={{ minHeight: 74 }}
        >
          {/* LOGO */}
          <Link
            to="/"
            aria-label="Velnix Solutions — Home"
            className="velnix-focus-ring relative z-10 flex shrink-0 items-center rounded-md transition-opacity duration-200 hover:opacity-90"
          >
            <img
              src="/image/logo/logo1.png"
              alt="Velnix Solutions"
              width={2172}
              height={724}
              style={{ height: 38, width: 'auto' }}
              decoding="async"
            />
          </Link>

          {/* DESKTOP NAV */}
          <LayoutGroup id="velnix-desktop-nav">
            <div className="relative z-10 hidden items-center gap-1.5 lg:flex">
              {NAV.map((group) => (
                <DesktopNavItem
                  key={group.label}
                  group={group}
                  isActive={isActive(group)}
                  shouldReduce={shouldReduce}
                  currentPath={currentPath}
                />
              ))}
            </div>
          </LayoutGroup>

          {/* DESKTOP RIGHT CONTROLS */}
          <div className="hidden items-center gap-4 lg:flex">
            <NavCTA scrolled={scrolled} />
          </div>

          {/* MOBILE HAMBURGER */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="velnix-focus-ring relative z-10 flex h-11 w-11 items-center justify-center rounded-md text-white transition-colors duration-150 hover:text-[#B6FF00] lg:hidden"
            style={{ background: 'transparent', border: 'none' }}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="velnix-mobile-menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={shouldReduce ? false : { rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={shouldReduce ? undefined : { rotate: 90, opacity: 0 }}
                  transition={{
                    duration: shouldReduce ? 0.01 : MOTION_DURATION.instant,
                    ease: MOTION_EASING.out,
                  }}
                  className="inline-flex"
                >
                  <X size={22} strokeWidth={2.5} aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={shouldReduce ? false : { rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={shouldReduce ? undefined : { rotate: -90, opacity: 0 }}
                  transition={{
                    duration: shouldReduce ? 0.01 : MOTION_DURATION.instant,
                    ease: MOTION_EASING.out,
                  }}
                  className="inline-flex"
                >
                  <Menu size={22} strokeWidth={2.5} aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* ── MOBILE MENU ── */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="velnix-mobile-menu"
              aria-label="Mobile navigation"
              initial={shouldReduce ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduce ? undefined : { opacity: 0, y: -8 }}
              transition={{
                duration: shouldReduce ? 0.01 : MOTION_DURATION.fast,
                ease: MOTION_EASING.out,
              }}
              style={{
                background: `radial-gradient(ellipse 80% 45% at 78% 0%, ${C.ga(0.08)} 0%, transparent 72%), ${C.black}`,
                borderTop: `1px solid ${C.wa(0.08)}`,
              }}
            >
              <div
                className="mx-auto max-w-7xl px-6 lg:px-8"
                style={{
                  paddingTop: '1rem',
                  paddingBottom: '2rem',
                  maxHeight: 'calc(100svh - 74px)',
                  overflowY: 'auto',
                }}
              >
                {/* Nav items */}
                <div className="mb-7 flex flex-col gap-0">
                  {NAV.map((group, index) => (
                    <motion.div
                      key={group.label}
                      initial={shouldReduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: shouldReduce ? 0 : index * 0.03,
                        duration: shouldReduce ? 0.01 : MOTION_DURATION.fast,
                        ease: MOTION_EASING.out,
                      }}
                    >
                      <MobileAccordion
                        group={group}
                        isActive={isActive(group)}
                        currentPath={currentPath}
                        onNavigate={closeMenu}
                        shouldReduce={shouldReduce}
                      />
                    </motion.div>
                  ))}
                </div>

                {/* Contact info */}
                <div className="mb-6 flex flex-col gap-3">
                  <a
                    href="mailto:info@velnixsolutions.com"
                    className="velnix-focus-ring inline-flex w-fit items-center gap-2 rounded-md py-1 text-sm leading-6 transition-colors duration-150 hover:text-[#B6FF00]"
                    style={{ color: C.secondary }}
                  >
                    <Mail size={14} strokeWidth={1.6} aria-hidden="true" />
                    <span>info@velnixsolutions.com</span>
                  </a>
                </div>

                {/* Mobile CTA */}
                <HoverMotion preset="glow" liftY={-1} tapScale={0.98}>
                  <a
                    href="https://calendar.app.google/F63aBoA5vxJdtihj7"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    className="velnix-focus-ring flex w-full items-center justify-center gap-3 rounded-[6px] py-3.5 font-inter text-[13px] font-semibold transition-colors duration-200 hover:bg-[#7DCC00]"
                    style={{
                      background: C.lime,
                      color: C.black,
                    }}
                    aria-label="Book a Strategy Call with Velnix Solutions"
                  >
                    <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
                    <span>Book a Strategy Call</span>
                  </a>
                </HoverMotion>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;