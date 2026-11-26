import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer id="support" className="border-t border-ink/15">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/brand/etudist-logo.png"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9"
          />
          <div>
            <p className="font-serif text-lg tracking-tight text-ink">
              {siteConfig.name}
            </p>
            <p className="text-sm text-ink/80">© 2026 {siteConfig.name}</p>
          </div>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <a
            href={`mailto:${siteConfig.supportEmail}`}
            className="text-ink underline-offset-4 hover:underline"
          >
            Contact Support
          </a>
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink underline-offset-4 hover:underline"
          >
            Instagram
          </a>
          <Link
            href="/privacy-policy"
            className="text-ink underline-offset-4 hover:underline"
          >
            Privacy Policy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
