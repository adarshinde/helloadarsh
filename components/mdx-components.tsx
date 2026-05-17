import type { MDXComponents } from "mdx/types";
import Image from "next/image";

export function Timeline({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col divide-y divide-border border border-border rounded-lg overflow-hidden my-4">
      {children}
    </div>
  );
}

export function TimelineRow({ leg, duration, notes }: { leg: string; duration: string; notes: string }) {
  return (
    <div className="flex items-baseline gap-4 px-4 py-3">
      <span className="font-medium text-sm w-44 shrink-0">{leg}</span>
      <span className="text-sm text-muted w-16 shrink-0">{duration}</span>
      <span className="text-sm text-muted">{notes}</span>
    </div>
  );
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="text-2xl font-semibold tracking-tight mt-8 mb-4 first:mt-0">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-xl font-semibold tracking-tight mt-8 mb-3">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-base font-semibold mt-6 mb-2">{children}</h3>
    ),
    p: ({ children }) => (
      <p className="leading-7 text-foreground mb-4">{children}</p>
    ),
    a: ({ href, children }) => (
      <a
        href={href}
        className="underline underline-offset-4 hover:text-muted transition-colors"
        target={href?.startsWith("http") ? "_blank" : undefined}
        rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    ),
    ul: ({ children }) => (
      <ul className="list-disc list-inside mb-4 space-y-1 text-foreground">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-inside mb-4 space-y-1 text-foreground">
        {children}
      </ol>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-border pl-4 text-muted italic my-4">
        {children}
      </blockquote>
    ),
    code: ({ children }) => (
      <code className="font-mono text-sm bg-border/50 rounded px-1 py-0.5">
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre className="font-mono text-sm bg-foreground text-background rounded-lg p-4 overflow-x-auto my-4">
        {children}
      </pre>
    ),
    img: ({ src, alt }) => (
      <span className="block my-6 text-center">
        <Image
          src={src ?? ""}
          alt={alt ?? ""}
          width={800}
          height={500}
          className="rounded-lg h-auto object-cover inline-block w-4/5"
        />
        {alt && (
          <span className="block text-center text-sm text-muted mt-2">{alt}</span>
        )}
      </span>
    ),
    hr: () => <hr className="border-border my-8" />,
    Timeline,
    TimelineRow,
    ...components,
  };
}
