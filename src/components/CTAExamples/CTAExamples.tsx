import CTA from '@/components/ui/CTA';

// ─────────────────────────────────────────────────────────────────────────────
// CTA EXAMPLES - Different variations using Velnix brand colors
// ─────────────────────────────────────────────────────────────────────────────

const CTAExamples = ({ className = '' }: { className?: string }) => {
  return (
    <div className="space-y-0">
      
      {/* Example 1: Main Hero CTA */}
      <CTA
        eyebrow="Building What Comes Next"
        title="We turn ambitious ideas into intelligent technology—designed, built, and scaled to create real-world impact."
        description="From startups to enterprises, we partner with those ready to solve bigger problems and build what's next."
        closingText="Let's build the future together."
        primaryLabel="Start a Project"
        primaryHref="/contact"
        secondaryLabel="View Our Work →"
        secondaryHref="/portfolio"
        variant="centered"
        background="gradient"
        size="md"
        buttonStyle="hero"
        className={className}
      />





    </div>
  );
};

export default CTAExamples;