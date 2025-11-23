import { ForwardRefExoticComponent, RefAttributes } from 'react';
import { LucideProps } from 'lucide-react';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { cn } from '@/lib/utils';

type DrawingIslandProps = {
  className?: string;
  onSelectToggle: (toggleName: string) => void;
  toggleItems: {
    name: string;
    Icon: ForwardRefExoticComponent<
      Omit<LucideProps, 'ref'> & RefAttributes<SVGSVGElement>
    >;
  }[];
};

const DrawingIsland = ({
  className,
  onSelectToggle,
  toggleItems,
}: DrawingIslandProps) => {
  return (
    <ToggleGroup
      className={cn(
        'bg-white border-1 border-solid  w-fit rounded-lg p-1',
        className
      )}
      type="single"
    >
      {toggleItems.map(({ name, Icon }) => (
        <ToggleGroupItem
          key={name}
          value={name}
          onClick={() => onSelectToggle(name)}
          aria-label={`Toggle ${name}`}
        >
          <Icon className="h-4 w-4" />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
};

export default DrawingIsland;
