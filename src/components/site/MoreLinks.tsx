"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

// Add future destinations here without expanding the main navigation.
const MORE_LINKS = [
  { label: "Integrated Solutions", href: "/integrated-solutions" },
];

export function MoreLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <button type="button" className="inline-flex items-center gap-2 rounded-md border border-[var(--gold-border)] px-3 py-2 text-xs text-[var(--gold-primary)] transition-colors hover:bg-[var(--bg-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold-primary)]">
          View more <ChevronDown size={13} aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={10} className="z-[310] min-w-60 border-[var(--gold-border)] bg-[var(--bg-primary)] p-2 text-[var(--text-primary)]">
        {MORE_LINKS.map(link => (
          <DropdownMenuItem key={link.href} asChild className="cursor-pointer p-3 focus:bg-[var(--bg-subtle)] focus:text-[var(--gold-primary)]">
            <Link href={link.href} onClick={onNavigate}>
              {link.label} <ArrowUpRight size={15} className="ml-auto" aria-hidden="true" />
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
