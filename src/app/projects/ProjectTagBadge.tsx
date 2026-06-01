import { Badge } from '@/components/ui/badge';
import { cn } from '@/app/utils/lib/utils';
import { TAG_STYLES } from './Projects.const';

type ProjectTagBadgeProps = {
  tag: string;
};

export const ProjectTagBadge = ({ tag }: ProjectTagBadgeProps) => {
  return (
    <Badge
      className={cn(
        'border-transparent',
        TAG_STYLES[tag] ?? 'bg-muted text-muted-foreground',
      )}
    >
      {tag}
    </Badge>
  );
};
