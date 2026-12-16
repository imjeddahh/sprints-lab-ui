"use client";

import { AnimatedButton } from "@/registry/sprints/animated-button/animated-button";
import { useToast } from "@/registry/sprints/toast/toast";

export function ToastDemo() {
  const { show, toast } = useToast();

  return (
    <>
      <AnimatedButton onClick={() => show("Saved ✓")}>Save</AnimatedButton>
      {toast}
    </>
  );
}
