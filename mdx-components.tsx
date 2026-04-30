import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children }) => (
      <h2 className="text-xl font-semibold text-foreground mt-10 mb-4">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-base font-semibold text-foreground mt-7 mb-3">
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="text-muted-foreground leading-relaxed mb-4">{children}</p>
    ),
    ul: ({ children }) => (
      <ul className="space-y-2 mb-4 ml-4">{children}</ul>
    ),
    li: ({ children }) => (
      <li className="flex gap-3 text-muted-foreground leading-relaxed">
        <span className="mt-2 flex-shrink-0 w-1 h-1 rounded-full bg-border" />
        <span>{children}</span>
      </li>
    ),
    strong: ({ children }) => (
      <strong className="font-semibold text-foreground">{children}</strong>
    ),
    a: ({ href, children }) => (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent underline underline-offset-4 hover:opacity-80 transition-opacity"
      >
        {children}
      </a>
    ),
    hr: () => <hr className="border-border my-8" />,
    ...components,
  };
}
