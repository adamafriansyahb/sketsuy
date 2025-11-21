import { useState } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import {
  Square,
  Diamond,
  Circle,
  MoveLeft,
  Minus,
  Pencil,
  Eraser,
} from 'lucide-react';
import DrawingIsland from '@/components/ui/drawing-island';
import RedoButton from '@/components/ui/redo-button';

const toggleItems = [
  {
    name: 'rectangle',
    Icon: Square,
  },
  {
    name: 'diamond',
    Icon: Diamond,
  },
  {
    name: 'circle',
    Icon: Circle,
  },
  {
    name: 'arrow',
    Icon: MoveLeft,
  },
  {
    name: 'line',
    Icon: Minus,
  },
  {
    name: 'pencil',
    Icon: Pencil,
  },
  {
    name: 'eraser',
    Icon: Eraser,
  },
];

export const Route = createFileRoute('/')({
  component: Index,
});

function Index() {
  const [selectedToggle, setSelectedToggle] = useState('');

  return (
    <>
      <DrawingIsland
        toggleItems={toggleItems}
        onSelectToggle={setSelectedToggle}
      />
      <RedoButton
        redoProps={{ disabled: false, onClick: () => alert('redo clicked') }}
        undoProps={{ disabled: false, onClick: () => alert('undo clicked') }}
      />
    </>
  );
}
