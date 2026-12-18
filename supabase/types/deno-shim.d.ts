// Minimal Deno globals, so the edge functions can be type-checked with the project's TypeScript.
// Deno itself provides the real ones at deploy time; this file is never deployed.
declare const Deno: {
  env: { get(name: string): string | undefined };
  serve(handler: (req: Request) => Response | Promise<Response>): void;
};
