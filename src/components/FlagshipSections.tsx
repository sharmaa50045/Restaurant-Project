import { useState } from 'react';
import { Check, ChevronDown, Plus, Utensils } from 'lucide-react';
import {
  COMBO_SETS,
  CRAFT_DRINKS,
  FAQ_ITEMS,
  formatINR,
  KITCHEN_STEPS,
  type ComboItem,
  type DrinkItem,
} from '../data/eateriaData';
import { SafeImage } from './SafeImage';

interface CombosSectionProps {
  onAddCombo: (combo: ComboItem) => void;
}

export function CombosSection({ onAddCombo }: CombosSectionProps) {
  return (
    <section id="combos" className="border-t border-white/[0.06] bg-[#161616] py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#EFB0B8]">
              Curated Value Sets
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.1rem,4vw,3.3rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#F5F2F0]">
              Late-Night <span className="text-[#EFB0B8]">Combos</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9A9490]">
            Chef-paired boxes designed for solo dinners, Friday booths, and midnight crews—priced
            below ordering individually.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {COMBO_SETS.map((combo) => {
            const savings = combo.compareAt - combo.price;
            return (
              <article
                key={combo.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                  combo.highlight
                    ? 'border-[#EFB0B8]/40 bg-[#272223] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]'
                    : 'border-white/[0.08] bg-[#222222] hover:border-white/18'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141414]">
                  <SafeImage
                    src={combo.image}
                    alt={combo.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs font-medium">
                    <span className="text-[#E5E0DC]">{combo.serves}</span>
                    <span className="text-[#A9D149] tabular-nums">Save {formatINR(savings)}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-bold tracking-tight text-[#F5F2F0]">
                          {combo.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#9A9490]">{combo.subtitle}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-display text-lg font-extrabold tabular-nums text-[#EFB0B8]">
                          {formatINR(combo.price)}
                        </p>
                        <p className="text-[11px] tabular-nums text-[#7A7470] line-through">
                          {formatINR(combo.compareAt)}
                        </p>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2 border-t border-white/[0.07] pt-4 text-xs text-[#D5D0CC]">
                      {combo.includes.map((line) => (
                        <li key={line} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#A9D149]" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddCombo(combo)}
                    className={`mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold transition-colors ${
                      combo.highlight
                        ? 'bg-[#EFB0B8] text-[#1A1A1A] hover:bg-[#F5C3CA]'
                        : 'border border-white/10 bg-[#303030] text-[#F5F2F0] hover:bg-[#3E3E3E]'
                    }`}
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.5} />
                    Add Combo to Bag
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface DrinksSectionProps {
  onAddDrink: (drink: DrinkItem) => void;
}

export function DrinksSection({ onAddDrink }: DrinksSectionProps) {
  return (
    <section id="drinks" className="py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-[#A9D149]">
              Zero-Proof Bar
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#F5F2F0]">
              Craft Drinks &amp; <span className="text-[#EFB0B8]">Pairings</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#9A9490]">
              Small-batch citrus coolers, smoked syrups, and cold-foam teas built to balance
              charred skewers and chili oil heat. Bottled chilled for delivery.
            </p>
          </div>

          <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#212121] px-6 sm:px-8 lg:col-span-8">
            {CRAFT_DRINKS.map((drink) => (
              <div
                key={drink.id}
                className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-display text-base font-bold text-[#F5F2F0]">
                      {drink.name}
                    </h3>
                    <span className="text-xs text-[#8A8480]">{drink.profile}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#9A9490]">
                    {drink.description}
                  </p>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                  <span className="font-display text-sm font-bold tabular-nums text-[#F5F2F0]">
                    {formatINR(drink.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddDrink(drink)}
                    aria-label={`Add ${drink.name} to bag`}
                    className="inline-flex h-9 items-center gap-1 rounded-lg border border-white/10 bg-[#2E2E2E] px-3.5 text-xs font-semibold text-[#F5F2F0] transition-colors hover:border-[#EFB0B8]/50 hover:bg-[#EFB0B8] hover:text-[#1A1A1A]"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CraftProcessSection() {
  return (
    <section className="border-y border-white/[0.06] bg-[#161616] py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wider text-[#EFB0B8]">
            From Wok to Door
          </p>
          <h2 className="font-display mt-3 text-[clamp(2rem,4vw,3.1rem)] font-extrabold tracking-[-0.03em] text-[#F5F2F0]">
            Built Like Fine Dining. <span className="text-[#EFB0B8]">Delivered Fast.</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {KITCHEN_STEPS.map((step) => (
            <div
              key={step.number}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#222222] p-6 transition-colors hover:border-white/18"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="font-display text-lg font-extrabold tabular-nums text-[#EFB0B8]">
                    {step.number}.
                  </span>
                  <span className="tabular-nums text-[#8A8480]">{step.time}</span>
                </div>
                <h3 className="font-display mt-5 text-lg font-bold tracking-tight text-[#F5F2F0]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9A9490]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface FaqAndEventsProps {
  onOpenReservation: () => void;
  onOpenContact: () => void;
}

export function FaqAndEventsSection({
  onOpenReservation,
  onOpenContact,
}: FaqAndEventsProps) {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Private dining & catering CTA card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#EFB0B8]/25 bg-gradient-to-br from-[#2B2223] via-[#232021] to-[#1C1C1C] p-8 sm:p-10 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#EFB0B8]">
                Private Dining &amp; Events
              </p>
              <h2 className="font-display mt-3 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#F5F2F0]">
                Hosting a birthday, dinner, or midnight shoot?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B5B0AC]">
                Reserve our long-table dining booth for groups of 8 to 24, or schedule custom
                thermal-packed catering trays delivered straight to your office or studio.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenReservation}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#EFB0B8] px-5 text-sm font-bold text-[#1A1A1A] transition-colors hover:bg-[#F5C3CA]"
              >
                <Utensils className="h-4 w-4" aria-hidden="true" />
                Book Group Table
              </button>
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex h-11 items-center rounded-xl border border-white/12 bg-[#2F2F2F] px-5 text-sm font-semibold text-[#F5F2F0] transition-colors hover:bg-[#3B3B3B]"
              >
                Catering Inquiry
              </button>
            </div>
          </div>

          {/* Right: Interactive FAQ accordion */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#A9D149]">
              Good to Know
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#F5F2F0]">
              Frequently Asked <span className="text-[#EFB0B8]">Questions</span>
            </h2>

            <div className="mt-7 divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#212121]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? '' : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-display text-sm font-bold text-[#F5F2F0] sm:text-base">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#EFB0B8] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen ? (
                      <p className="px-6 pb-5 text-sm leading-relaxed text-[#A39D99]">
                        {item.answer}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
