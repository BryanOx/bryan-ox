import { site } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n/types";
import { GitHubIcon } from "./icons";

export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
      <div className="flex flex-col items-start justify-between gap-3 border-t-2 border-foreground/15 py-8 text-sm text-muted sm:flex-row sm:items-center">
        <p>
          © {site.name}. {dict.footer.builtWith}
        </p>
        <a
          href={site.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 text-foreground decoration-2 underline-offset-4 hover:underline"
        >
          <GitHubIcon className="size-4" />
          {dict.footer.github}
          <span className="sr-only">(@{site.githubHandle})</span>
        </a>
      </div>
    </footer>
  );
}
