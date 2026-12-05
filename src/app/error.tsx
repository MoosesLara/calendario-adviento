"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ retry }: { error: Error; retry: () => void }) {
  return (
    <main role="alert" className="m-auto space-y-4 p-8 text-center">
      <h1 className="text-2xl font-semibold">Algo salió mal</h1>
      <Button onClick={() => retry()}>Intentar de nuevo</Button>
    </main>
  );
}
