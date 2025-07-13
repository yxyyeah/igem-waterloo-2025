import { useEffect, useState } from "react";
import { Badge } from "react-bootstrap";

interface CounterProps {
  max: number;
  durationSeconds: number; // total animation time in seconds
  intervalMs?: number; // update interval in ms
}

export default function Counter({
  max,
  durationSeconds,
  intervalMs = 50,
}: CounterProps) {
  const [count, setCount] = useState(0);

  // Calculate how many steps to reach max in durationSeconds
  const totalSteps = Math.ceil((durationSeconds * 1000) / (intervalMs + 5));
  const step = max / totalSteps;

  useEffect(() => {
    if (count >= max) return;

    const timer = setInterval(() => {
      setCount((prev) => {
        const next = prev + step;
        return next >= max ? max : next;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [count, max, step, intervalMs]);

  const formattedCount = Math.floor(count).toLocaleString();

  return (
    <Badge
      bg="light"
      text="dark"
      style={{ fontSize: "2rem", padding: "0.75rem 1.5rem" }}
    >
      {formattedCount}
    </Badge>
  );
}
