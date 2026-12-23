import { useState } from 'react';
import { Menu, ShoppingBag, Truck, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  scrollProgress?: number;
  onOpenCart: () => void;
  onOrderNow: () => void;
  onOpenReservations: () => void;
  onOpenContact: () => void;
}

export function Header({
  cartCount,
  scrollProgress = 0,
  onOpenCart,
  onOrderNow,
  onOpenReservations,
  onOpenContact,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (action?: () => void) => {
    setMobileMenuOpen(false);
    if (action) action();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#1A1A1A]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#home"
          className="font-display shrink-0 whitespace-nowrap text-xl font-bold tracking-tight text-[#F5F2F0] transition-opacity hover:opacity-85"
        >
          Eateria
        </a>

        {/* Zone 2: Clean single-line typography nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[#B5B0AC] md:flex"
        >
          <a
            href="#home"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-[#F5F2F0]"
          >
            Home
          </a>
          <a
            href="#menu"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-[#F5F2F0]"
          >
            Menu
          </a>
          <button
            type="button"
            onClick={onOpenReservations}
            className="shrink-0 whitespace-nowrap transition-colors hover:text-[#F5F2F0]"
          >
            Reservations
          </button>
          <a
            href="#story"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-[#F5F2F0]"
          >
            Our Story
          </a>
          <button
            type="button"
            onClick={onOpenContact}
            className="shrink-0 whitespace-nowrap transition-colors hover:text-[#F5F2F0]"
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Primary action + cart trigger */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onOrderNow}
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#EFB0B8] px-4 py-2 text-xs font-semibold text-[#1A1A1A] transition-colors hover:bg-[#F5C3CA] sm:inline-flex"
          >
            <Truck className="h-3.5 w-3.5" aria-hidden="true" />
            Order Now
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag with ${cartCount} items`}
            className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#2E2E2E] text-[#F5F2F0] transition-colors hover:bg-[#3A3A3A]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            {cartCount > 0 ? (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#A9D149] px-1 text-[11px] font-bold tabular-nums text-[#1A1A1A]">
                {cartCount}
              </span>
            ) : null}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#2E2E2E] text-[#F5F2F0] transition-colors hover:bg-[#3A3A3A] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation drawer */}
      {mobileMenuOpen ? (
        <div className="border-t border-white/[0.06] bg-[#1E1E1E] px-5 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3 text-sm font-medium">
            <a
              href="#home"
              onClick={() => handleNavClick()}
              className="py-1.5 text-[#F5F2F0] hover:text-[#EFB0B8]"
            >
              Home
            </a>
            <a
              href="#menu"
              onClick={() => handleNavClick()}
              className="py-1.5 text-[#B5B0AC] hover:text-[#F5F2F0]"
            >
              Menu
            </a>
            <button
              type="button"
              onClick={() => handleNavClick(onOpenReservations)}
              className="py-1.5 text-left text-[#B5B0AC] hover:text-[#F5F2F0]"
            >
              Reservations
            </button>
            <a
              href="#story"
              onClick={() => handleNavClick()}
              className="py-1.5 text-[#B5B0AC] hover:text-[#F5F2F0]"
            >
              Our Story
            </a>
            <button
              type="button"
              onClick={() => handleNavClick(onOpenContact)}
              className="py-1.5 text-left text-[#B5B0AC] hover:text-[#F5F2F0]"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(onOrderNow)}
              className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#EFB0B8] px-4 text-sm font-semibold text-[#1A1A1A]"
            >
              <Truck className="h-4 w-4" aria-hidden="true" />
              Order Now
            </button>
          </nav>
        </div>
      ) : null}

      {/* Hairline scroll progress indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full bg-transparent"
      >
        <div
          className="h-full origin-left bg-[#EFB0B8]/80 transition-transform duration-150"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
        />
      </div>
    </header>
  );
}
