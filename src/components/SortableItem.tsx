import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card, CardContent } from "./ui/card";

interface SortableItemProps {
  id: string;
  label: string;
}

export default function SortableItem({ id, label }: SortableItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  return (
    <Card
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className="mb-2 cursor-grab select-none"
      {...attributes}
      {...listeners}
    >
      <CardContent className="flex items-center justify-between">
        <span className="font-medium text-lg">{label}</span>
      </CardContent>
    </Card>
  );
}
