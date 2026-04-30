import Link from "next/link";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";

export const metadata = { title: "404 — Page Not Found" };

export default function NotFound() {
  return (
    <Container className="py-24 md:py-32 flex flex-col items-center text-center">
      <p className="font-mono text-sm text-primary tracking-widest uppercase mb-3">
        404
      </p>
      <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground mb-4">
        Page not found
      </h1>
      <p className="text-muted-foreground max-w-md mb-10">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/" className={buttonVariants({ variant: "primary", size: "lg" })}>
        Back to home
      </Link>
    </Container>
  );
}
