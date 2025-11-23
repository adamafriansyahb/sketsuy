import { UndoIcon, RedoIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { cn } from '@/lib/utils';

type ActionButtonProps = {
  disabled: boolean;
  onClick: () => void;
};

type HistoryControlsProps = {
  className?: string;
  undoProps: ActionButtonProps;
  redoProps: ActionButtonProps;
};

const HistoryControls = ({
  className,
  undoProps,
  redoProps,
}: HistoryControlsProps) => {
  const { disabled: undoDisabled, onClick: onClickUndo } = undoProps;
  const { disabled: redoDisabled, onClick: onClickRedo } = redoProps;

  return (
    <ButtonGroup
      orientation="horizontal"
      aria-label="History controls"
      className={cn(className)}
    >
      <Button
        disabled={undoDisabled}
        onClick={onClickUndo}
        variant="outline"
        size="icon"
      >
        <UndoIcon />
      </Button>
      <Button
        disabled={redoDisabled}
        onClick={onClickRedo}
        variant="outline"
        size="icon"
      >
        <RedoIcon />
      </Button>
    </ButtonGroup>
  );
};

export default HistoryControls;
