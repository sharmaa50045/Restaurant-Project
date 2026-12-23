import { useEffect, useState } from 'react';
import { Clock, Flame, Minus, Plus, X } from 'lucide-react';
import { formatINR, type DishItem, type SpiceLevel } from '../data/eateriaData';
import { SafeImage } from './SafeImage';

interface DishModalProps {
  dish: DishItem | null;
  onClose: () => void;
  onAddToCart: (dish: DishItem, spice: SpiceLevel, quantity: number, notes: string) => void;
}

const SPICE_LEVELS: SpiceLevel[] = ['Mild', 'Medium', 'Spicy'];

export function DishModal({ dish, onClose, onAddToCart }: DishModalProps) {
  const [spice, setSpice] = useState<SpiceLevel>(dish?.defaultSpice ?? 'Medium');
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (dish) {
      setSpice(dish.defaultSpice);
      setQuantity(1);
      setNotes('');
    }
  }, [dish]);

  if (!dish) return null;

  const total = dish.price * quantity;

  const handleSubmit = () => {
    onAddToCart(dish, spice, quantity, notes.trim());
    setQuantity(1);
    setNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={dish.name}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#222222] text-[#F5F2F0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#181818]">
          <SafeImage src={dish.image} alt={dish.name} className="h-full w-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#222222] to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dish details"
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1A1A1A]/80 text-[#F5F2F0] backdrop-blur-sm transition-colors hover:bg-[#1A1A1A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-6 pb-6 pt-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#B5B0AC]">
                {dish.category}
                {dish.dietary ? ` · ${dish.dietary}` : ''}
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#F5F2F0]">
                {dish.name}
              </h2>
            </div>
            <span className="font-display shrink-0 text-xl font-bold tabular-nums text-[#EFB0B8]">
              {formatINR(dish.price)}
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#B5B0AC]">{dish.description}</p>

          <div className="mt-3 flex items-center gap-4 text-xs text-[#8A8480]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#A9D149]" aria-hidden="true" />
              {dish.prepTime}
            </span>
            <span>·</span>
            <span className="tabular-nums">{dish.calories}</span>
          </div>

          {/* Spice level selector */}
          <div className="mt-5">
            <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#F5F2F0]">
              <Flame className="h-3.5 w-3.5 text-[#EFB0B8]" aria-hidden="true" />
              Spice level
            </span>
            <div className="grid grid-cols-3 gap-2">
              {SPICE_LEVELS.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSpice(level)}
                  className={`rounded-lg border py-2 text-xs font-semibold transition-colors ${
                    spice === level
                      ? 'border-[#EFB0B8] bg-[#EFB0B8] text-[#1A1A1A]'
                      : 'border-white/10 bg-[#2C2C2C] text-[#B5B0AC] hover:text-[#F5F2F0]'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="mt-4">
            <label
              htmlFor="dish-notes"
              className="mb-1.5 block text-xs font-semibold text-[#F5F2F0]"
            >
              Kitchen note (optional)
            </label>
            <input
              id="dish-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="No peanuts, extra lime, sauce on the side..."
              className="w-full rounded-lg border border-white/10 bg-[#2C2C2C] px-3.5 py-2.5 text-sm text-[#F5F2F0] placeholder:text-[#78726E]"
            />
          </div>

          {/* Qty + Add CTA */}
          <div className="mt-6 flex items-center gap-3">
            <div className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/10 bg-[#2C2C2C] px-2">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-1 text-[#B5B0AC] hover:text-[#F5F2F0]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-6 text-center text-sm font-semibold tabular-nums">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="p-1 text-[#B5B0AC] hover:text-[#F5F2F0]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="h-11 flex-1 rounded-lg bg-[#EFB0B8] px-5 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-[#F5C3CA]"
            >
              Add to Bag · {formatINR(total)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
