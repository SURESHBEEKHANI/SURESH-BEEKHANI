import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  EditorialEyebrow,
  EditorialHeading,
  EditorialSubtext,
  HoverMotion,
  MOTION_DISTANCE,
  Reveal,
} from '@/components/animations';

// ─────────────────────────────────────────────────────────────────────────────
// VELNIX BRAND TOKENS
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  black: '#050505',
  graphite: '#111111',
  white: '#FFFFFF',
  lime: '#B6FF00',
  green: '#7DCC00',
  la: (o: number) => `rgba(182,255,0,${o})`,
  ga: (o: number) => `rgba(125,204,0,${o})`,
  wa: (o: number) => `rgba(255,255,255,${o})`,
};

// ─────────────────────────────────────────────────────────────────────────────
// CTA COMPONENT INTERFACE
// ─────────────────────────────────────────────────────────────────────────────
interface CTAProps {
  // Content
  eyebrow?: string;
  title: string;
  description?: string;
  closingText?: string;
  
  // Primary CTA
  primaryLabel: string;
  primaryHref: string;
  primaryIcon?: 'arrow-right' | 'arrow-up-right' | 'none';
  
  // Secondary CTA (optional)
  secondaryLabel?: string;
  secondaryHref?: string;
  
  // Styling
  variant?: 'default' | 'centered' | 'split';
  background?: 'dark' | 'gradient';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  
  // Custom styling
  className?: string;
  buttonStyle?: 'default' | 'hero';
}

// ─────────────────────────────────────────────────────────────────────────────
// CTA COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
const CTA: React.FC<CTAProps> = ({
  eyebrow,
  title,
  description,
  closingText,
  primaryLabel,
  primaryHref,
  primaryIcon = 'arrow-right',
  secondaryLabel,
  secondaryHref,
  variant = 'centered',
  background = 'gradient',
  size = 'lg',
  fullWidth = false,
  className = '',
  buttonStyle = 'default',
}) => {
  
  // Size configurations
  const sizeConfig = {
    sm: {
      container: 'py-12 px-6',
      eyebrow: 'text-xs tracking-[0.2em] mb-4',
      title: 'text-2xl sm:text-3xl',
      description: 'text-base',
      button: 'px-6 py-3',
    },
    md: {
      container: 'py-16 px-8',
      eyebrow: 'text-xs tracking-[0.22em] mb-5',
      title: 'text-3xl sm:text-4xl',
      description: 'text-lg',
      button: 'px-6 py-4',
    },
    lg: {
      container: 'py-20 px-8 lg:py-24',
      eyebrow: 'text-xs tracking-[0.24em] mb-6',
      title: 'text-3xl sm:text-4xl lg:text-5xl',
      description: 'text-lg sm:text-xl',
      button: 'px-6 py-4',
    },
  };

  const config = sizeConfig[size];

  const renderIcon = () => {
    if (primaryIcon === 'none') return null;
    const IconComponent = primaryIcon === 'arrow-up-right' ? ArrowUpRight : ArrowRight;
    return <IconComponent size={17} strokeWidth={2.5} />;
  };

  const backgroundStyles = background === 'gradient' 
    ? {
        background: `radial-gradient(ellipse 60% 80% at 50% 20%, ${C.ga(0.15)} 0%, ${C.la(0.05)} 40%, transparent 80%), ${C.black}`,
      }
    : { background: C.black };

  return (
    <section 
      className={`relative overflow-hidden w-full font-display ${config.container} ${fullWidth ? 'px-6 sm:px-10 lg:px-16' : ''} ${className}`}
      style={backgroundStyles}
    >
      {/* Background Effects */}
      {background === 'gradient' && (
        <>
          {/* Dot grid pattern */}
          <div 
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />
          
          {/* Ambient glows */}
          <div
            className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full pointer-events-none"
            style={{
              background: `radial-gradient(circle, ${C.lime} 0%, transparent 70%)`,
              opacity: 0.03,
              filter: 'blur(80px)',
            }}
          />
          <div
            className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full pointer-events-none"
            style={{
              background: `radial-gradient(circle, ${C.green} 0%, transparent 70%)`,
              opacity: 0.02,
              filter: 'blur(60px)',
            }}
          />
        </>
      )}

      <div className={`relative z-10 ${fullWidth ? 'w-full max-w-[1200px] mx-auto' : 'max-w-4xl mx-auto'}`}>
        <div className={`${variant === 'centered' ? 'text-center' : 'text-left'}`}>
          
          {/* Eyebrow */}
          {eyebrow && (
            <EditorialEyebrow
              centered={variant === 'centered'}
              className={config.eyebrow}
            >
              {eyebrow}
            </EditorialEyebrow>
          )}

          {/* Title */}
          <EditorialHeading
            as="h2"
            variant="words"
            text={title}
            delay={0.06}
            className={`font-black leading-tight tracking-[-0.04em] mb-6 ${config.title}`}
            style={{ color: C.white }}
          />

          {/* Description */}
          {description && (
            <EditorialSubtext
              delay={0.14}
              className={`leading-relaxed mb-8 max-w-2xl ${variant === 'centered' ? 'mx-auto' : ''} ${config.description}`}
              style={{ color: C.wa(0.7) }}
            >
              {description}
            </EditorialSubtext>
          )}

          {closingText && (
            <p className={`mb-8 max-w-2xl text-base font-semibold leading-7 text-white sm:text-lg sm:leading-8 ${variant === 'centered' ? 'mx-auto' : ''}`}>
              {closingText}
            </p>
          )}

          {/* CTA Buttons */}
          <Reveal
            direction="up"
            distance={MOTION_DISTANCE.sm}
            delay={0.18}
            className={`${buttonStyle === 'hero' ? 'flex flex-col gap-3 sm:flex-row sm:gap-4' : 'flex flex-col gap-4 sm:flex-row'} ${variant === 'centered' ? 'justify-center' : 'justify-start'}`}
          >
            {/* Primary CTA */}
            {buttonStyle === 'hero' ? (
              <HoverMotion
                preset="glow"
                liftY={-2}
                tapScale={0.98}
                className="inline-block"
              >
                <a
                  href={primaryHref}
                  className="group velnix-focus-ring inline-flex min-h-12 items-center gap-3 rounded-[6px] px-5 py-3.5 font-inter text-[13px] font-semibold transition-colors duration-200 hover:bg-[#7DCC00]"
                  style={{
                    background: C.lime,
                    color: C.black,
                    lineHeight: 1,
                    textDecoration: 'none',
                  }}
                >
                  <span>{primaryLabel}</span>
                  {renderIcon()}
                </a>
              </HoverMotion>
            ) : (
              <a
                href={primaryHref}
                className={`inline-flex items-center justify-center gap-3 rounded-md text-[13px] font-semibold font-inter transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] ${config.button}`}
                style={{
                  background: C.lime,
                  color: C.black,
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = C.green;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = C.lime;
                }}
              >
                <span>{primaryLabel}</span>
                {renderIcon()}
              </a>
            )}

            {/* Secondary CTA */}
            {secondaryLabel && secondaryHref && (
              buttonStyle === 'hero' ? (
                <HoverMotion
                  preset="subtle"
                  liftY={-2}
                  tapScale={0.98}
                  className="inline-block"
                >
                  <a
                    href={secondaryHref}
                    className="group velnix-focus-ring inline-flex min-h-12 items-center gap-2.5 rounded-[6px] border px-5 py-3.5 font-inter text-[13px] font-semibold text-white transition-colors duration-200 hover:border-[#B6FF00] hover:text-[#B6FF00]"
                    style={{
                      background: 'rgba(17, 17, 17, 0.85)',
                      borderColor: C.la(0.35),
                      lineHeight: 1,
                      textDecoration: 'none',
                    }}
                  >
                    <span>{secondaryLabel}</span>
                  </a>
                </HoverMotion>
              ) : (
                <a
                  href={secondaryHref}
                  className={`inline-flex items-center justify-center gap-3 rounded-md text-[13px] font-semibold font-inter transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] ${config.button}`}
                  style={{
                    background: C.wa(0.04),
                    color: C.white,
                    textDecoration: 'none',
                    border: `2px solid ${C.wa(0.48)}`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = C.lime;
                    e.currentTarget.style.color = C.lime;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = C.wa(0.48);
                    e.currentTarget.style.color = C.white;
                  }}
                >
                  <span>{secondaryLabel}</span>
                </a>
              )
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default CTA;