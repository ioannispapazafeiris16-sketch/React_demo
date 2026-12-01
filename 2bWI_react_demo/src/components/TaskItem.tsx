import { useState } from "react";

interface TaskItemProps {
  title: string;
  priority?: string;
}

export default function TaskItem({
  title,
  priority = "Normal",
}: TaskItemProps) {
  const [isDone, setIsDone] = useState(false);

  return (
    <div>
      <span>{title}</span>
      <span> - Priorität: {priority}</span>
      <button onClick={() => setIsDone((previous) => !previous)}>
        {isDone ? "Undo" : "Complete"}
      </button>
    </div>
  );
}