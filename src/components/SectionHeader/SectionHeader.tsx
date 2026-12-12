import { Badge } from '@/components/ui/badge';
import { LucideIcon } from 'lucide-react';
import { EditorialHeading, EditorialSubtext } from '@/components/animations';

interface SectionHeaderProps {
  badge?: string;
  badgeIcon?: LucideIcon;
  title: string;
  highlight?: string;
  description?: string;
  centered?: boolean;
  className?: string;
}

/**
 * Professional, reusable section header component
 * Ensures consistent styling across all sections
 */
export const SectionHeader = ({
  badge,
  badgeIcon: BadgeIcon,
  title,
  highlight,
  description,
  centered = true,
  className = ''
}: SectionHeaderProps) => {
  return (
    <div className={`${centered ? 'text-center' : ''} mb-8 sm:mb-10 ${className}`}>
      {badge && (
        <Badge 
          variant="outline" 
          className="mb-3 sm:mb-4 px-3 sm:px-4 py-1.5 sm:py-2 bg-primary/5 text-white border-primary/30 font-medium text-xs sm:text-sm rounded-full hover:bg-primary/5 transition-all duration-300"
        >
          {BadgeIcon && <BadgeIcon className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />}
          {badge}
        </Badge>
      )}
      
      <EditorialHeading
        as="h2"
        variant="words"
        text={title}
        accentText={highlight}
        className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4 leading-tight"
      />
      
      {centered && (
        <div className="w-16 sm:w-20 h-0.5 sm:h-1 bg-gradient-to-r from-velnix-green to-velnix-lime mx-auto mb-4 sm:mb-6 rounded-full" />
      )}
      
      {description && (
        <EditorialSubtext className="text-base sm:text-lg text-white/90 max-w-3xl mx-auto leading-relaxed">
          {description}
        </EditorialSubtext>
      )}
    </div>
  );
};
