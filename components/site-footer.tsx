import { site } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n/types";
import { GitHubIcon } from "./icons";

export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-muted sm:flex-row">
        <p>
          © {site.name} · {dict.footer.builtWith}
        </p>
        <a
          href={site.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
        >
          <GitHubIcon className="size-4" />
          {dict.footer.github}
          <span className="sr-only">(@{site.githubHandle})</span>
        </a>
      </div>
    </footer>
  );
}
