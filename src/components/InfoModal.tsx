import { Clock, MapPin, Phone, Truck, X } from 'lucide-react';
import {
  DELIVERY_ZONES,
  formatINR,
  FREE_DELIVERY_THRESHOLD,
  type DeliveryZone,
} from '../data/eateriaData';

export type InfoModalType = 'delivery' | 'contact' | 'privacy' | 'terms' | 'cookies' | null;

interface InfoModalProps {
  type: InfoModalType;
  selectedZone: DeliveryZone;
  onSelectZone: (zone: DeliveryZone) => void;
  onClose: () => void;
}

export function InfoModal({ type, selectedZone, onSelectZone, onClose }: InfoModalProps) {
  if (!type) return null;

  const titles: Record<Exclude<InfoModalType, null>, string> = {
    delivery: 'Delivery Coverage & Fees',
    contact: 'Visit or Contact Eateria',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    cookies: 'Cookie Policy',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={titles[type]}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#222222] text-[#F5F2F0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
          <h2 className="font-display text-lg font-bold tracking-tight">{titles[type]}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#2E2E2E] text-[#B5B0AC] hover:bg-[#3A3A3A] hover:text-[#F5F2F0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-6 py-5 text-sm leading-relaxed text-[#B5B0AC]">
          {type === 'delivery' ? (
            <div className="space-y-4">
              <p className="flex items-center gap-2 text-[#F5F2F0]">
                <Truck className="h-4 w-4 text-[#A9D149]" aria-hidden="true" />
                Free delivery on all orders over {formatINR(FREE_DELIVERY_THRESHOLD)} · Hot-packed
                till 2:00 AM
              </p>
              <div className="divide-y divide-white/[0.06] rounded-xl border border-white/[0.08] bg-[#1C1C1C]">
                {DELIVERY_ZONES.map((zone) => {
                  const active = zone.id === selectedZone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => onSelectZone(zone)}
                      className={`flex w-full items-center justify-between px-4 py-3 text-left transition-colors ${
                        active ? 'bg-[#EFB0B8]/10 text-[#F5F2F0]' : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 font-medium">
                        <MapPin
                          className={`h-3.5 w-3.5 ${active ? 'text-[#EFB0B8]' : 'text-[#8A8480]'}`}
                          aria-hidden="true"
                        />
                        {zone.name}
                        <span className="text-xs font-normal text-[#8A8480]">{zone.distance}</span>
                      </span>
                      <span className="flex items-center gap-4 text-xs tabular-nums">
                        <span className="text-[#A9D149]">{zone.etaMinutes} min</span>
                        <span className="w-12 text-right text-[#B5B0AC]">
                          {formatINR(zone.fee)}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : type === 'contact' ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EFB0B8]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#F5F2F0]">Kitchen &amp; Dining Room</p>
                  <p className="mt-0.5">14 Pali Hill Lane, Bandra West, Mumbai 400050</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#A9D149]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#F5F2F0]">Hours</p>
                  <p className="mt-0.5">Monday – Sunday · 11:00 AM to 2:00 AM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#EFB0B8]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#F5F2F0]">Direct line</p>
                  <p className="mt-0.5 tabular-nums">+91 98201 44210 · hello@eateria.in</p>
                </div>
              </div>
            </div>
          ) : type === 'privacy' ? (
            <p>
              Eateria uses your order name, phone number, and delivery address strictly to fulfill
              orders and table reservations. Your cart and bookings are saved locally in your
              browser and never sold or shared with third-party advertisers.
            </p>
          ) : type === 'terms' ? (
            <p>
              Orders are freshly prepared upon confirmation and cannot be modified once fired on the
              wok. Estimated delivery times reflect average courier travel times and may vary during
              peak late-night hours or weather events.
            </p>
          ) : (
            <p>
              This storefront uses only essential local storage to remember your active shopping
              bag, selected delivery neighborhood, and table reservations between visits.
            </p>
          )}
        </div>

        <div className="border-t border-white/[0.08] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-lg bg-[#2E2E2E] px-4 py-2.5 text-sm font-semibold text-[#F5F2F0] transition-colors hover:bg-[#3A3A3A]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
