import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Flame,
  Info,
  Instagram,
  MapPin,
  Pause,
  Play,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Truck,
  Utensils,
  X,
} from 'lucide-react';
import {
  CRAFT_STATS,
  DELIVERY_ZONES,
  formatINR,
  HERO_BOWL_IMAGE,
  INITIAL_CART,
  MENU_DISHES,
  TESTIMONIALS,
  VIBE_CARDS,
  type CartItem,
  type ComboItem,
  type DeliveryZone,
  type DishItem,
  type DrinkItem,
  type MenuCategory,
  type OrderMode,
  type SpiceLevel,
} from './data/eateriaData';
import { AmbientFoodReel } from './components/AmbientFoodReel';
import { CartDrawer } from './components/CartDrawer';
import { DishModal } from './components/DishModal';
import {
  CombosSection,
  CraftProcessSection,
  DrinksSection,
  FaqAndEventsSection,
} from './components/FlagshipSections';
import { Header } from './components/Header';
import { InfoModal, type InfoModalType } from './components/InfoModal';
import { ReservationModal, type ReservationRecord } from './components/ReservationModal';
import { SafeImage } from './components/SafeImage';

const CATEGORIES: MenuCategory[] = ['All', 'Wok & Noodles', 'Grill & Skewers', 'Seafood'];

const MARQUEE_ITEMS = [
  'Char-Grilled Over Open Flame',
  'Delivered Hot in 30 Minutes',
  'Open Daily Until 2 AM · Mumbai',
  'Handmade Roasted Peanut Glaze',
  'Same Bandra Kitchen Dine-In & Delivery',
  'Free Delivery Over ₹999',
];

const HERO_REEL_SLIDES = [
  { src: '/assets/images/dish_chili_stirfry.webp', alt: 'Smoked chili stir-fry' },
  { src: '/assets/images/dish_herb_lobster.webp', alt: 'Grilled herb lobster' },
  { src: '/assets/images/dish_steak_noodles.webp', alt: 'Sesame steak noodles' },
  { src: '/assets/images/dish_lemongrass_skewers.webp', alt: 'Lemongrass chicken skewers' },
];

const FOOTER_REEL_SLIDES = [
  { src: '/assets/images/dish_steak_noodles.webp', alt: 'Sesame steak noodles' },
  { src: '/assets/images/dish_chili_penne.webp', alt: 'Spicy chili penne' },
  { src: '/assets/images/dish_herb_lobster.webp', alt: 'Grilled herb lobster' },
];

const CART_STORAGE_KEY = 'eateria_in_cart_v2';
const ZONE_STORAGE_KEY = 'eateria_in_zone_v2';
const RES_STORAGE_KEY = 'eateria_in_reservations_v2';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as CartItem[];
    } catch {
      // ignore storage errors
    }
    return INITIAL_CART;
  });

  const [selectedZone, setSelectedZone] = useState<DeliveryZone>(() => {
    try {
      const saved = localStorage.getItem(ZONE_STORAGE_KEY);
      if (saved) {
        const found = DELIVERY_ZONES.find((z) => z.id === saved);
        if (found) return found;
      }
    } catch {
      // ignore storage errors
    }
    return DELIVERY_ZONES[0]; // Bandra West default
  });

  const [savedReservations, setSavedReservations] = useState<ReservationRecord[]>(() => {
    try {
      const raw = localStorage.getItem(RES_STORAGE_KEY);
      if (raw) return JSON.parse(raw) as ReservationRecord[];
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeVibe, setActiveVibe] = useState<OrderMode>('delivery');
  const [orderMode, setOrderMode] = useState<OrderMode>('delivery');
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [testimonialPaused, setTestimonialPaused] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [storyReveal, setStoryReveal] = useState(0.2);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [videosPlaying, setVideosPlaying] = useState(true);

  const storyRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVideosPlaying(false);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ZONE_STORAGE_KEY, selectedZone.id);
    } catch {
      // ignore storage errors
    }
  }, [selectedZone]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setStoryReveal(1);
    }

    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.max(0, Math.min(1, window.scrollY / docHeight)));
      }
      if (prefersReduced) return;
      const el = storyRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = (vh * 0.85 - rect.top) / (rect.height + vh * 0.2);
      setStoryReveal(Math.max(0.2, Math.min(1, progress)));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (testimonialPaused) return;
    const id = window.setInterval(() => {
      setActiveTestimonial((curr) => (curr + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [testimonialPaused]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const dishQuantitiesInCart = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cart) {
      map[item.dishId] = (map[item.dishId] ?? 0) + item.quantity;
    }
    return map;
  }, [cart]);

  const filteredDishes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_DISHES.filter((d) => {
      const matchesCat = activeCategory === 'All' || d.category === activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        d.name.toLowerCase().includes(query) ||
        d.description.toLowerCase().includes(query) ||
        d.category.toLowerCase().includes(query)
      );
    });
  }, [activeCategory, searchQuery]);

  const spotlightDish = MENU_DISHES[0]; // Grilled Herb Lobster
  const satayDish = MENU_DISHES[1]; // Signature Satay Bowl
  const steakNoodlesDish = MENU_DISHES[2]; // Sesame Steak Noodles
  const lemongrassDish = MENU_DISHES[4]; // Lemongrass Chicken Skewers

  const handleAddToCart = (
    dish: DishItem,
    spice: SpiceLevel = dish.defaultSpice,
    quantity = 1,
    notes = '',
  ) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.dishId === dish.id && item.spice === spice && item.notes === notes,
      );
      if (existing) {
        return prev.map((item) =>
          item.cartId === existing.cartId
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [
        ...prev,
        {
          cartId: `${dish.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          dishId: dish.id,
          name: dish.name,
          price: dish.price,
          image: dish.image,
          spice,
          notes,
          quantity,
        },
      ];
    });
    showToast(`Added ${dish.name} to bag`);
  };

  const handleAddCombo = (combo: ComboItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.dishId === combo.id);
      if (existing) {
        return prev.map((item) =>
          item.cartId === existing.cartId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [
        ...prev,
        {
          cartId: `${combo.id}-${Date.now()}`,
          dishId: combo.id,
          name: combo.name,
          price: combo.price,
          image: combo.image,
          spice: 'Medium',
          notes: combo.serves,
          quantity: 1,
        },
      ];
    });
    showToast(`Added ${combo.name} to bag`);
  };

  const handleAddDrink = (drink: DrinkItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.dishId === drink.id);
      if (existing) {
        return prev.map((item) =>
          item.cartId === existing.cartId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [
        ...prev,
        {
          cartId: `${drink.id}-${Date.now()}`,
          dishId: drink.id,
          name: drink.name,
          price: drink.price,
          image: HERO_BOWL_IMAGE,
          spice: 'Mild',
          notes: drink.profile,
          quantity: 1,
        },
      ];
    });
    showToast(`Added ${drink.name} to bag`);
  };

  const handleUpdateQty = (cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const handleSaveReservation = (record: ReservationRecord) => {
    setSavedReservations((prev) => {
      const next = [record, ...prev];
      try {
        localStorage.setItem(RES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
    showToast(`Table reserved for ${record.time}`);
  };

  const scrollToMenuWithMode = (mode: OrderMode) => {
    setOrderMode(mode);
    setActiveVibe(mode);
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleVibeAction = (mode: OrderMode) => {
    setActiveVibe(mode);
    if (mode === 'dinein') {
      setReservationOpen(true);
    } else {
      scrollToMenuWithMode(mode);
    }
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes('@')) return;
    setNewsletterDone(true);
    setNewsletterEmail('');
    showToast("You're on the late-night menu list");
  };

  const cycleTestimonial = (dir: -1 | 1) => {
    setActiveTestimonial((curr) => (curr + dir + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const activeVibeConfig = VIBE_CARDS.find((v) => v.id === activeVibe) ?? VIBE_CARDS[0];
  const currentReview = TESTIMONIALS[activeTestimonial];
  const reviewDish = MENU_DISHES.find((d) => d.id === currentReview.orderedDishId) ?? satayDish;

  const storyWords =
    "you shouldn't have to choose between a premium dining experience and the convenience of home delivery.".split(
      ' ',
    );

  return (
    <div id="home" className="min-h-screen overflow-x-clip bg-[#1A1A1A] text-[#F5F2F0]">
      <Header
        cartCount={cartCount}
        scrollProgress={scrollProgress}
        onOpenCart={() => setCartOpen(true)}
        onOrderNow={() => scrollToMenuWithMode('delivery')}
        onOpenReservations={() => setReservationOpen(true)}
        onOpenContact={() => setInfoModal('contact')}
      />

      <main>
        {/* CINEMATIC ZOMATO-STYLE VIDEO HERO STAGE */}
        <section className="relative overflow-hidden pt-14 sm:pt-20">
          {/* Clear, high-contrast full-bleed culinary reel backdrop */}
          <AmbientFoodReel
            slides={HERO_REEL_SLIDES}
            playing={videosPlaying}
            intervalMs={5200}
            opacityClassName="opacity-92"
            variant="hero"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#141414]/60 via-[#141414]/38 to-[#1A1A1A]"
          />

          {/* Subtle video play/pause control */}
          <button
            type="button"
            onClick={() => setVideosPlaying((p) => !p)}
            aria-label={videosPlaying ? 'Pause background video' : 'Play background video'}
            className="absolute right-5 top-5 z-20 inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-[#1A1A1A]/70 px-3 text-xs font-medium text-[#E5E0DC] backdrop-blur-md transition-colors hover:border-[#EFB0B8]/50 hover:text-[#F5F2F0] sm:right-8"
          >
            {videosPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 text-[#EFB0B8]" aria-hidden="true" />
                <span className="hidden sm:inline">Pause reel</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-[#A9D149]" aria-hidden="true" />
                <span className="hidden sm:inline">Play reel</span>
              </>
            )}
          </button>

          <div className="relative z-10 mx-auto max-w-[1280px] px-5 text-center sm:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#252525]/90 px-4 py-1.5 text-xs font-medium text-[#C8C3BE] backdrop-blur-sm">
              <Flame className="h-3.5 w-3.5 text-[#A9D149]" aria-hidden="true" />
              <span>Now delivering till 2 AM · Same kitchen dine-in</span>
            </div>

            <h1 className="font-display mx-auto mt-6 max-w-5xl text-[clamp(2.75rem,5.9vw,5rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-[#F5F2F0] [text-shadow:0_4px_28px_rgba(0,0,0,0.85)]">
              Pan-Asian Crave
              <br />
              <span className="text-[#EFB0B8]">Delivered in 30 Minutes</span>
              <br />
              or Enjoy Here
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#E5E0DC] [text-shadow:0_2px_18px_rgba(0,0,0,0.9)] sm:text-base">
              Flame-charred skewers, wok-seared noodles, and roasted seafood plated fresh from our
              open-fire kitchen—built for late-night tables and fast home delivery.
            </p>

            {/* Primary CTA Cluster */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollToMenuWithMode('delivery')}
                className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#EFB0B8] px-6 text-sm font-bold text-[#1A1A1A] shadow-[0_12px_32px_-8px_rgba(239,176,184,0.45)] transition-all hover:bg-[#F5C3CA] hover:-translate-y-0.5"
              >
                <Truck className="h-4 w-4" aria-hidden="true" />
                Order Delivery Now
              </button>
              <button
                type="button"
                onClick={() => setReservationOpen(true)}
                className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/12 bg-[#2B2B2B] px-6 text-sm font-semibold text-[#F5F2F0] transition-colors hover:bg-[#363636]"
              >
                <Utensils className="h-4 w-4 text-[#B5B0AC]" aria-hidden="true" />
                Reserve Table
              </button>
              <button
                type="button"
                onClick={() => scrollToMenuWithMode('takeaway')}
                className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/12 bg-[#2B2B2B] px-6 text-sm font-semibold text-[#F5F2F0] transition-colors hover:bg-[#363636]"
              >
                <ShoppingBag className="h-4 w-4 text-[#B5B0AC]" aria-hidden="true" />
                Order Takeaway
              </button>
            </div>

            {/* Clean unboxed proof strip */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#A39D99]">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-flex items-center gap-0.5 text-[#A9D149]" aria-hidden="true">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <Star className="h-3.5 w-3.5 fill-current" />
                </span>
                <span className="font-semibold tabular-nums text-[#F5F2F0]">4.9</span>
                <span>(2,847 reviews)</span>
              </span>
              <span aria-hidden="true" className="hidden text-[#5C5754] sm:inline">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 text-[#EFB0B8]" aria-hidden="true" />
                Free delivery over ₹999
              </span>
              <span aria-hidden="true" className="hidden text-[#5C5754] sm:inline">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#A9D149]" aria-hidden="true" />
                Open till 2 AM
              </span>
            </div>
          </div>

          {/* Monumental Hero Bowl + Flanking Interactive Dish Cards */}
          <div className="relative mt-10 flex w-full justify-center pb-16 pt-8 sm:mt-14 sm:pb-24">
            <div
              aria-hidden="true"
              className="hero-wing-gradient pointer-events-none absolute inset-x-0 top-12 bottom-0"
              style={{
                clipPath: 'polygon(0 0, 50% 40%, 100% 0, 100% 100%, 0 100%)',
              }}
            />

            <div className="relative z-10 mx-auto flex w-full max-w-[1280px] items-center justify-center px-5 sm:px-8">
              {/* Left floating interactive card (desktop) */}
              <div className="hidden w-60 shrink-0 flex-col gap-3 rounded-2xl border border-white/10 bg-[#222021]/90 p-5 text-left shadow-2xl backdrop-blur-md lg:mr-10 lg:flex">
                <p className="text-xs font-medium text-[#EFB0B8]">Featured Tonight</p>
                <p className="font-display text-base font-bold leading-snug text-[#F5F2F0]">
                  Signature Satay Bowl
                </p>
                <p className="text-xs leading-relaxed text-[#9A9490]">
                  Char-grilled skewers, crisp cucumber &amp; roasted peanut dip.
                </p>
                <div className="mt-1 flex items-center justify-between border-t border-white/[0.08] pt-3">
                  <span className="font-display text-base font-bold tabular-nums text-[#F5F2F0]">
                    {formatINR(satayDish.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAddToCart(satayDish)}
                    className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#EFB0B8] px-3 text-xs font-bold text-[#1A1A1A] transition-colors hover:bg-[#F5C3CA]"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
                    Add
                  </button>
                </div>
              </div>

              {/* Center circular studio hero bowl */}
              <div className="relative flex shrink-0 items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-[min(94vw,640px)] w-[min(94vw,640px)] rounded-full border border-white/[0.08]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-[min(104vw,740px)] w-[min(104vw,740px)] rounded-full border border-[#EFB0B8]/[0.12]"
                />
                <button
                  type="button"
                  onClick={() => setSelectedDish(satayDish)}
                  aria-label="Inspect Signature Satay Bowl"
                  className="group relative aspect-square w-[min(86vw,540px)] overflow-hidden rounded-full bg-[#191919] ring-1 ring-white/12 shadow-[0_40px_96px_-14px_rgba(0,0,0,0.92)] transition-transform duration-500 hover:scale-[1.02]"
                >
                  <SafeImage
                    src={HERO_BOWL_IMAGE}
                    alt="Overhead studio view of Eateria Signature Satay Bowl with char-grilled skewers, cucumber slices, chilies, cilantro, and peanut dipping sauce"
                    loading="eager"
                    className="h-full w-full scale-[1.18] rounded-full object-cover"
                  />
                </button>
              </div>

              {/* Right floating interactive ETA / rating card (desktop) */}
              <div className="hidden w-56 shrink-0 flex-col gap-3 rounded-2xl border border-white/10 bg-[#222021]/90 p-4 text-left shadow-2xl backdrop-blur-md lg:ml-8 lg:flex">
                <p className="text-xs font-medium text-[#A9D149]">Live Kitchen Pace</p>
                <p className="font-display text-3xl font-extrabold tabular-nums text-[#F5F2F0]">
                  {selectedZone.etaMinutes} min
                </p>
                <p className="text-xs leading-relaxed text-[#9A9490]">
                  Estimated hot delivery to{' '}
                  <span className="font-medium text-[#F5F2F0]">{selectedZone.name}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => setInfoModal('delivery')}
                  className="mt-1 inline-flex items-center justify-between border-t border-white/[0.08] pt-3 text-xs font-semibold text-[#EFB0B8] hover:text-[#F5C3CA]"
                >
                  Change neighborhood
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Sleek Editorial Marquee Ribbon */}
          <div className="overflow-hidden border-y border-white/[0.07] bg-[#141414]/95 py-3.5">
            <div className="animate-marquee items-center gap-10">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <div
                  key={`${item}-${idx}`}
                  className="flex shrink-0 items-center gap-10 text-xs font-semibold tracking-wide text-[#C8C3BE]"
                >
                  <span>{item}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EFB0B8]" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SIGNATURE TRIO + SCROLL-LIT STORY + CRAFT STATS */}
        <section id="story" ref={storyRef} className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            {/* Clickable razor-sharp signature plates trio */}
            <div className="mb-20 grid grid-cols-1 items-center gap-10 sm:grid-cols-3 sm:gap-8">
              {[
                { dish: lemongrassDish, elevated: false },
                { dish: satayDish, elevated: true },
                { dish: steakNoodlesDish, elevated: false },
              ].map(({ dish, elevated }) => (
                <button
                  key={dish.id}
                  type="button"
                  onClick={() => setSelectedDish(dish)}
                  className={`group flex flex-col items-center text-center ${
                    elevated ? 'sm:-translate-y-4' : ''
                  }`}
                >
                  <div
                    className={`animate-plate-hover overflow-hidden rounded-full bg-[#191919] ring-1 ring-white/10 shadow-[0_28px_60px_-14px_rgba(0,0,0,0.85)] ${
                      elevated ? 'h-56 w-56 sm:h-64 sm:w-64' : 'h-48 w-48 sm:h-52 sm:w-52'
                    }`}
                  >
                    <SafeImage
                      src={dish.image}
                      alt={dish.name}
                      className={`h-full w-full object-cover ${
                        dish.isCircular ? 'scale-[1.18]' : 'scale-[1.06]'
                      }`}
                    />
                  </div>
                  <span className="mt-5 font-display text-sm font-bold text-[#F5F2F0] transition-colors group-hover:text-[#EFB0B8]">
                    {dish.name}
                  </span>
                  <span className="mt-0.5 text-xs tabular-nums text-[#8A8480]">
                    {dish.category} · {formatINR(dish.price)}
                  </span>
                </button>
              ))}
            </div>

            {/* Iconic two-tone scroll-lit statement */}
            <div className="mx-auto max-w-4xl text-center">
              <p className="mb-4 text-xs font-semibold tracking-wider text-[#EFB0B8]">
                Our Kitchen Philosophy
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3.8vw,3rem)] font-bold leading-[1.2] tracking-[-0.025em]">
                <span className="text-[#F5F2F0]">Eateria was born from a simple belief: </span>
                {storyWords.map((word, idx) => {
                  const wordThreshold = idx / storyWords.length;
                  const lit = storyReveal >= wordThreshold * 0.8 + 0.12;
                  return (
                    <span
                      key={`${word}-${idx}`}
                      className="transition-colors duration-300"
                      style={{ color: lit ? '#F5F2F0' : '#585452' }}
                    >
                      {word}{' '}
                    </span>
                  );
                })}
              </h2>
            </div>

            {/* Refined 3-column kitchen craft strip */}
            <div className="mx-auto mt-16 grid max-w-3xl grid-cols-1 divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#212121] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {CRAFT_STATS.map((stat) => (
                <div key={stat.value} className="px-6 py-6 text-center">
                  <p className="font-display text-3xl font-extrabold tabular-nums text-[#EFB0B8]">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-xs text-[#A39D99]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CHEF'S SPOTLIGHT + TONIGHT'S CRAVINGS MENU */}
        <section id="menu" className="py-24 sm:py-32">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="text-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#252525] px-3.5 py-1.5 text-xs font-medium text-[#C8C3BE]">
                <Flame className="h-3.5 w-3.5 text-[#EFB0B8]" aria-hidden="true" />
                <span>Trending Now</span>
              </p>
              <h2 className="font-display mt-4 text-[clamp(2.1rem,4.2vw,3.3rem)] font-extrabold tracking-[-0.03em] text-[#F5F2F0]">
                Tonight&apos;s <span className="text-[#EFB0B8]">Cravings</span>
              </h2>
            </div>

            {/* Full-Width Dramatic Chef's Spotlight Card */}
            <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-[#222021] lg:grid-cols-12">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#141414] lg:col-span-6 lg:aspect-auto lg:min-h-[380px]">
                <SafeImage
                  src={spotlightDish.image}
                  alt={spotlightDish.name}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#222021]/60 hidden lg:block" />
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#A9D149]">
                    <span>Chef&apos;s Signature</span>
                    <span aria-hidden="true" className="text-[#5C5754]">
                      ·
                    </span>
                    <span className="text-[#A39D99]">{spotlightDish.prepTime}</span>
                    <span aria-hidden="true" className="text-[#5C5754]">
                      ·
                    </span>
                    <span className="tabular-nums text-[#A39D99]">{spotlightDish.calories}</span>
                  </div>

                  <h3 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#F5F2F0] sm:text-4xl">
                    {spotlightDish.name}
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B5B0AC] sm:text-base">
                    {spotlightDish.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleAddToCart(spotlightDish)}
                    className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#EFB0B8] px-5 text-sm font-bold text-[#1A1A1A] transition-colors hover:bg-[#F5C3CA]"
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.5} />
                    Order Now · {formatINR(spotlightDish.price)}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedDish(spotlightDish)}
                    className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/12 bg-[#2E2E2E] px-5 text-sm font-semibold text-[#F5F2F0] transition-colors hover:bg-[#3A3A3A]"
                  >
                    Customize Spice
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive category filter + quick dish search */}
            <div className="mt-10 flex flex-col items-center justify-between gap-4 md:flex-row">
              <div
                role="tablist"
                aria-label="Menu categories"
                className="flex flex-wrap items-center justify-center gap-2 md:justify-start"
              >
                {CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#EFB0B8] text-[#1A1A1A]'
                          : 'border border-white/[0.08] bg-[#252525] text-[#B5B0AC] hover:bg-[#2F2F2F] hover:text-[#F5F2F0]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-64">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8A8480]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dishes..."
                  aria-label="Search menu dishes"
                  className="h-9 w-full rounded-lg border border-white/[0.08] bg-[#242424] pl-9 pr-8 text-xs text-[#F5F2F0] placeholder:text-[#7A7470] transition-colors focus:border-[#EFB0B8]/50"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear dish search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A8480] hover:text-[#F5F2F0]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                ) : null}
              </div>
            </div>

            {/* Uniform 3-column crisp studio dish grid */}
            {filteredDishes.length === 0 ? (
              <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#232323] px-6 py-12 text-center">
                <p className="font-display text-lg font-bold text-[#F5F2F0]">
                  No dishes matched &ldquo;{searchQuery}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('All');
                  }}
                  className="mt-4 rounded-lg bg-[#EFB0B8] px-4 py-2 text-xs font-bold text-[#1A1A1A]"
                >
                  Show All Dishes
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredDishes.map((dish) => {
                  const qtyInBag = dishQuantitiesInCart[dish.id] ?? 0;
                  return (
                    <article
                      key={dish.id}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#232323] transition-all duration-300 hover:-translate-y-1 hover:border-[#EFB0B8]/30 hover:shadow-[0_24px_50px_-18px_rgba(0,0,0,0.8)]"
                    >
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => setSelectedDish(dish)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedDish(dish);
                          }
                        }}
                        className="relative aspect-square w-full overflow-hidden bg-[#181818]"
                      >
                        <SafeImage
                          src={dish.image}
                          alt={dish.name}
                          fallbackLabel={dish.name}
                          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                            dish.isCircular ? 'scale-[1.06]' : ''
                          }`}
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                        <span className="absolute bottom-3.5 left-4 text-xs font-medium text-[#E5E0DC]">
                          {dish.prepTime}
                          {dish.dietary ? ` · ${dish.dietary}` : ''}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart(dish);
                          }}
                          aria-label={`Quick add ${dish.name} to bag`}
                          className="absolute bottom-3 right-3 inline-flex h-10 min-w-10 items-center justify-center gap-1 rounded-lg bg-[#EFB0B8] px-2.5 text-xs font-bold text-[#1A1A1A] shadow-lg transition-colors hover:bg-[#F5C3CA]"
                        >
                          <Plus className="h-4 w-4" strokeWidth={2.5} />
                          {qtyInBag > 0 ? <span className="tabular-nums">{qtyInBag}</span> : null}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedDish(dish)}
                        className="flex flex-1 flex-col gap-1.5 px-5 py-4 text-left"
                      >
                        <div className="flex w-full items-center justify-between gap-3">
                          <span className="truncate font-display text-base font-bold text-[#F5F2F0] transition-colors group-hover:text-[#EFB0B8]">
                            {dish.name}
                          </span>
                          <span className="shrink-0 font-display text-sm font-bold tabular-nums text-[#F5F2F0]">
                            {formatINR(dish.price)}
                          </span>
                        </div>
                        <p className="line-clamp-2 text-xs leading-relaxed text-[#9A9490]">
                          {dish.description}
                        </p>
                      </button>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* EXPANDED FLAGSHIP SECTIONS: COMBOS & DRINKS */}
        <CombosSection onAddCombo={handleAddCombo} />
        <DrinksSection onAddDrink={handleAddDrink} />

        {/* INTERACTIVE CHOOSE YOUR VIBE VISUAL STAGE */}
        <section className="border-y border-white/[0.06] bg-[#161616] py-24 sm:py-32">
          <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
            {/* Left sticky live photography stage */}
            <div className="lg:sticky lg:top-24 lg:col-span-6">
              <h2 className="font-display text-[clamp(2.1rem,4vw,3.2rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#F5F2F0]">
                Choose Your <span className="text-[#EFB0B8]">Vibe</span>
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#9A9490] sm:text-base">
                Same kitchen. Same chef. Switch between modes to preview your experience tonight.
              </p>

              <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#222222] shadow-2xl">
                <SafeImage
                  key={activeVibeConfig.id}
                  src={activeVibeConfig.previewImage}
                  alt={activeVibeConfig.previewLabel}
                  className="animate-stage-fade h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display text-xl font-bold text-[#F5F2F0]">
                      {activeVibeConfig.previewLabel}
                    </p>
                    <p className="mt-0.5 text-xs text-[#D5D0CC]">{activeVibeConfig.previewMeta}</p>
                  </div>
                  <span className="shrink-0 font-display text-xs font-bold text-[#A9D149]">
                    Live
                  </span>
                </div>
              </div>
            </div>

            {/* Right 3 interactive stacked experience cards */}
            <div className="space-y-4 lg:col-span-6 lg:pt-2">
              {VIBE_CARDS.map((card) => {
                const isActive = activeVibe === card.id;
                const Icon =
                  card.id === 'delivery'
                    ? Truck
                    : card.id === 'dinein'
                      ? Utensils
                      : ShoppingBag;

                return (
                  <div
                    key={card.id}
                    onClick={() => setActiveVibe(card.id)}
                    className={`rounded-2xl border p-6 transition-all duration-200 sm:p-7 ${
                      isActive
                        ? 'border-[#EFB0B8]/40 bg-[#292425] shadow-[0_20px_50px_-16px_rgba(0,0,0,0.65)]'
                        : 'border-white/[0.08] bg-[#222222] hover:border-white/18'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                          isActive ? 'bg-[#EFB0B8] text-[#1A1A1A]' : 'bg-[#F5F2F0] text-[#1A1A1A]'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-medium text-[#8A8480]">
                        {card.id === 'delivery'
                          ? '30 min avg'
                          : card.id === 'dinein'
                            ? 'Open till 2 AM'
                            : '15 min pickup'}
                      </span>
                    </div>

                    <h3 className="font-display mt-5 text-xl font-bold tracking-tight text-[#F5F2F0]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#9A9490]">{card.subtitle}</p>

                    <ul className="mt-4 space-y-1.5 text-sm text-[#D5D0CC]">
                      {card.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#A9D149]" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleVibeAction(card.id);
                      }}
                      className={`mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold transition-colors ${
                        isActive
                          ? 'bg-[#EFB0B8] text-[#1A1A1A] hover:bg-[#F5C3CA]'
                          : 'border border-white/10 bg-[#323232] text-[#F5F2F0] hover:bg-[#404040]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {card.ctaLabel}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4-STEP KITCHEN CRAFT PROCESS */}
        <CraftProcessSection />

        {/* LUXURY TESTIMONIALS + ORDERED DISH LINK */}
        <section className="py-24 sm:py-32">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="text-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#252525] px-3.5 py-1.5 text-xs font-medium text-[#C8C3BE]">
                <span>Guest Reviews</span>
              </p>
              <h2 className="font-display mx-auto mt-4 max-w-xl text-[clamp(2rem,3.8vw,3.1rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#F5F2F0]">
                Honest <span className="text-[#EFB0B8]">Feedback</span>
                <br />
                From Valued Customers
              </h2>
            </div>

            <div
              onMouseEnter={() => setTestimonialPaused(true)}
              onMouseLeave={() => setTestimonialPaused(false)}
              className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              {/* Main quote panel */}
              <div
                key={`quote-${currentReview.id}`}
                className="animate-quote-fade flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#242424] p-7 sm:p-10 lg:col-span-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className="flex items-center gap-1 text-[#A9D149]"
                      aria-label={`${currentReview.rating} out of 5 stars`}
                    >
                      {Array.from({ length: currentReview.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => cycleTestimonial(-1)}
                        aria-label="Previous review"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#303030] text-[#B5B0AC] hover:text-[#F5F2F0]"
                      >
                        <ChevronUp className="h-4 w-4 -rotate-90" />
                      </button>
                      <button
                        type="button"
                        onClick={() => cycleTestimonial(1)}
                        aria-label="Next review"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#303030] text-[#B5B0AC] hover:text-[#F5F2F0]"
                      >
                        <ChevronDown className="h-4 w-4 -rotate-90" />
                      </button>
                    </div>
                  </div>

                  <blockquote className="mt-6 text-lg leading-relaxed text-[#ECE7E3] sm:text-2xl sm:leading-[1.45]">
                    &ldquo;{currentReview.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/[0.07] pt-6">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EFB0B8] font-display text-sm font-extrabold text-[#1A1A1A]">
                      {currentReview.initials}
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-[#F5F2F0]">
                        {currentReview.name}
                      </p>
                      <p className="text-xs text-[#9A9490]">
                        {currentReview.role} · {currentReview.neighborhood}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5" role="tablist" aria-label="Select review">
                    {TESTIMONIALS.map((t, idx) => (
                      <button
                        key={t.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeTestimonial}
                        aria-label={`Show review by ${t.name}`}
                        onClick={() => setActiveTestimonial(idx)}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === activeTestimonial
                            ? 'w-6 bg-[#EFB0B8]'
                            : 'w-1.5 bg-[#524E4C] hover:bg-[#7A7470]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Paired razor-sharp "Guest Ordered" dish card */}
              <div
                key={`dish-${currentReview.id}`}
                className="animate-quote-fade flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#242424] lg:col-span-4"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#181818] lg:flex-1 lg:aspect-auto">
                  <SafeImage
                    src={reviewDish.image}
                    alt={reviewDish.name}
                    className={`h-full w-full object-cover ${
                      reviewDish.isCircular ? 'scale-[1.12]' : ''
                    }`}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#242424] to-transparent" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-medium text-[#A39D99]">Ordered in this review</p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <p className="font-display truncate text-base font-bold text-[#F5F2F0]">
                      {reviewDish.name}
                    </p>
                    <span className="shrink-0 font-display text-sm font-bold tabular-nums text-[#EFB0B8]">
                      {formatINR(reviewDish.price)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAddToCart(reviewDish)}
                    className="mt-4 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-[#EFB0B8] px-4 text-xs font-bold text-[#1A1A1A] transition-colors hover:bg-[#F5C3CA]"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
                    Try {reviewDish.name}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WE DELIVER EVERYWHERE */}
        <section className="rose-radial-glow relative overflow-hidden py-24 sm:py-32">
          {/* Crisp flanking studio bowls peeking from viewport edges */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-1/2 hidden h-64 w-64 -translate-y-1/2 overflow-hidden rounded-full ring-1 ring-white/10 shadow-2xl lg:block xl:-left-16"
          >
            <SafeImage
              src={lemongrassDish.image}
              alt=""
              className="h-full w-full scale-[1.08] object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-1/2 hidden h-64 w-64 -translate-y-1/2 overflow-hidden rounded-full ring-1 ring-white/10 shadow-2xl lg:block xl:-right-16"
          >
            <SafeImage
              src={steakNoodlesDish.image}
              alt=""
              className="h-full w-full scale-[1.08] object-cover"
            />
          </div>

          <div className="relative z-10 mx-auto max-w-[780px] px-5 text-center sm:px-8">
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.2rem)] font-extrabold tracking-[-0.03em] text-[#F5F2F0]">
              We Deliver <span className="text-[#EFB0B8]">Everywhere</span>
            </h2>
            <p className="mt-3 text-sm text-[#A39D99]">
              Select your neighborhood to preview live delivery ETA and fee.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
              {DELIVERY_ZONES.map((zone) => {
                const isSelected = zone.id === selectedZone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedZone(zone)}
                    className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-medium transition-colors ${
                      isSelected
                        ? 'border-[#EFB0B8] bg-[#EFB0B8]/15 text-[#F5F2F0]'
                        : 'border-white/[0.08] bg-[#242424] text-[#B5B0AC] hover:border-white/20 hover:text-[#F5F2F0]'
                    }`}
                  >
                    <MapPin
                      className={`h-3.5 w-3.5 ${isSelected ? 'text-[#EFB0B8]' : 'text-[#8A8480]'}`}
                      aria-hidden="true"
                    />
                    {zone.name}
                  </button>
                );
              })}
            </div>

            <div className="mx-auto mt-8 flex max-w-xl flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#252525]/95 p-5 shadow-2xl sm:flex-row sm:px-6">
              <div className="flex items-center gap-3.5 text-left">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F5F2F0] text-[#1A1A1A]">
                  <Truck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-[#A39D99]">
                    Arrival to {selectedZone.name}, Mumbai · {selectedZone.distance} ·{' '}
                    {formatINR(selectedZone.fee)} fee
                  </p>
                  <p className="font-display text-2xl font-extrabold tabular-nums text-[#A9D149]">
                    {selectedZone.etaMinutes} minutes
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setInfoModal('delivery')}
                className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/12 bg-[#343434] px-4 text-xs font-semibold text-[#F5F2F0] transition-colors hover:bg-[#444444]"
              >
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
                View Delivery Info
              </button>
            </div>
          </div>
        </section>

        {/* PRIVATE DINING, CATERING & FAQ ACCORDION */}
        <FaqAndEventsSection
          onOpenReservation={() => setReservationOpen(true)}
          onOpenContact={() => setInfoModal('contact')}
        />
      </main>

      {/* CINEMATIC VIDEO FOOTER BOOKEND */}
      <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#141414] pt-20 sm:pt-24">
        {/* Clear full-bleed closing culinary reel backdrop */}
        <AmbientFoodReel
          slides={FOOTER_REEL_SLIDES}
          playing={videosPlaying}
          intervalMs={5800}
          opacityClassName="opacity-85"
          variant="footer"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#141414]/65 via-[#141414]/42 to-[#111111]/88"
        />

        <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-5 sm:grid-cols-12 sm:px-8">
          <div className="sm:col-span-5">
            <a
              href="#home"
              className="font-display text-4xl font-extrabold tracking-tight text-[#F5F2F0]"
            >
              Eateria
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#9A9490]">
              Mumbai&apos;s late-night Pan-Asian kitchen. Crafted on Pali Hill, Bandra West — whether
              you&apos;re on the couch or in our booth till 2 AM.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setInfoModal('contact')}
                aria-label="Visit Eateria on Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#232323] text-[#B5B0AC] transition-colors hover:text-[#EFB0B8]"
              >
                <Instagram className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setInfoModal('contact')}
                aria-label="Eateria contact details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#232323] text-[#B5B0AC] transition-colors hover:text-[#EFB0B8]"
              >
                <MapPin className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="sm:col-span-4">
            <h3 className="font-display text-sm font-bold text-[#F5F2F0]">Late-Night Drops</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#9A9490]">
              Get seasonal skewer specials and weekend booth priority straight to your inbox.
            </p>
            {newsletterDone ? (
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A9D149]">
                <Check className="h-4 w-4" aria-hidden="true" />
                Subscribed — see you Friday night
              </p>
            ) : (
              <form onSubmit={handleNewsletter} className="mt-3 flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@email.com"
                  aria-label="Email address for seasonal specials"
                  className="h-10 min-w-0 flex-1 rounded-lg border border-white/10 bg-[#222222] px-3 text-xs text-[#F5F2F0] placeholder:text-[#78726E]"
                />
                <button
                  type="submit"
                  className="h-10 shrink-0 rounded-lg bg-[#EFB0B8] px-4 text-xs font-bold text-[#1A1A1A] transition-colors hover:bg-[#F5C3CA]"
                >
                  Join
                </button>
              </form>
            )}
          </div>

          <div className="sm:col-span-3 sm:text-right">
            <h3 className="font-display text-sm font-bold text-[#F5F2F0]">Quick Links</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#9A9490]">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToMenuWithMode('delivery')}
                  className="transition-colors hover:text-[#F5F2F0]"
                >
                  Order Online
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setReservationOpen(true)}
                  className="transition-colors hover:text-[#F5F2F0]"
                >
                  Reserve Table
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToMenuWithMode('takeaway')}
                  className="transition-colors hover:text-[#F5F2F0]"
                >
                  Order Takeaway
                </button>
              </li>
              <li>
                <a href="#story" className="transition-colors hover:text-[#F5F2F0]">
                  Our Story
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setInfoModal('contact')}
                  className="transition-colors hover:text-[#F5F2F0]"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Rising sharp studio satay bowl */}
        <div className="relative mt-10 flex h-56 justify-center overflow-hidden sm:h-72 md:h-80">
          <div className="h-[min(86vw,540px)] w-[min(86vw,540px)] translate-y-4 overflow-hidden rounded-full bg-[#191919] ring-1 ring-white/10 shadow-[0_-20px_70px_-10px_rgba(0,0,0,0.8)] sm:translate-y-6">
            <SafeImage
              src={HERO_BOWL_IMAGE}
              alt="Signature Eateria satay skewer bowl"
              className="h-full w-full scale-[1.18] rounded-full object-cover"
            />
          </div>
        </div>

        <div className="relative z-10 border-t border-white/[0.06] bg-[#111111]">
          <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-3 px-5 py-4 text-xs text-[#8A8480] sm:flex-row sm:px-8">
            <p>&copy; 2026 Eateria India · Bandra West, Mumbai. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setInfoModal('privacy')}
                className="transition-colors hover:text-[#F5F2F0]"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setInfoModal('terms')}
                className="transition-colors hover:text-[#F5F2F0]"
              >
                Terms of Service
              </button>
              <button
                type="button"
                onClick={() => setInfoModal('cookies')}
                className="transition-colors hover:text-[#F5F2F0]"
              >
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Drawers & Modals */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        orderMode={orderMode}
        onModeChange={setOrderMode}
        selectedZone={selectedZone}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      <DishModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddToCart={handleAddToCart}
      />

      <ReservationModal
        open={reservationOpen}
        onClose={() => setReservationOpen(false)}
        savedReservations={savedReservations}
        onConfirmReservation={handleSaveReservation}
      />

      <InfoModal
        type={infoModal}
        selectedZone={selectedZone}
        onSelectZone={(z) => setSelectedZone(z)}
        onClose={() => setInfoModal(null)}
      />

      {toastMessage ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-white/12 bg-[#252525] px-4 py-2.5 text-xs font-semibold text-[#F5F2F0] shadow-2xl"
        >
          {toastMessage}
        </div>
      ) : null}
    </div>
  );
}
