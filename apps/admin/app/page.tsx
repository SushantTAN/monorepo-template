"use client";

import { Button, Card } from "@acme/ui";
import { greet } from "@acme/utils";

export default function Page() {
  return (
    <main className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Turborepo + Next.js + Tailwind (Admin)</h1>
      <p className="text-green-300">{greet("Developer")}</p>

      <Card>
        <div className="flex items-center gap-3">
          <Button onClick={() => alert('Shared UI Works!')}>Shared Button</Button>
          <span className="text-sm text-zinc-500">This button comes from <code>@acme/ui</code></span>
        </div>
      </Card>
    </main>
  );
}
