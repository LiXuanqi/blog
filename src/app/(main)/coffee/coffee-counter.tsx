"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const steps = [
  ["The build can wait a minute.", "Brew a virtual cup"],
  ["Coffee for you. Water for the dog.", "Refill"],
  ["The build is still running.", "One more?"],
  ["The tests can probably hear colors now.", "Switch to water"],
];

export function CoffeeCounter() {
  const [cups, setCups] = useState(0);
  const [message, label] = steps[cups];
  return (
    <>
      <p role="status" className="text-muted-foreground">
        {message}
      </p>
      <Button
        className="cursor-pointer rounded-full"
        onClick={() => setCups((cups + 1) % steps.length)}
      >
        {label}
      </Button>
    </>
  );
}
