import { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import {
  formatINR,
  FREE_DELIVERY_THRESHOLD,
  type CartItem,
  type DeliveryZone,
  type OrderMode,
} from '../data/eateriaData';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  orderMode: OrderMode;
  onModeChange: (mode: OrderMode) => void;
  selectedZone: DeliveryZone;
  onUpdateQty: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  orderMode,
  onModeChange,
  selectedZone,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [orderNumber, setOrderNumber] = useState<string>('');
  const [formError, setFormError] = useState('');

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const effectiveMode = orderMode === 'takeaway' ? 'takeaway' : 'delivery';
  const qualifiesFree = subtotal >= FREE_DELIVERY_THRESHOLD || effectiveMode === 'takeaway';
  const deliveryFee = items.length === 0 ? 0 : qualifiesFree ? 0 : selectedZone.fee;
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  const handleClose = () => {
    if (checkoutStep === 'confirmed') {
      setCheckoutStep('cart');
      setFormError('');
    }
    onClose();
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setFormError('Please enter your name and phone number.');
      return;
    }
    if (effectiveMode === 'delivery' && !deliveryAddress.trim()) {
      setFormError('Please provide a delivery street address.');
      return;
    }
    setFormError('');
    const num = `ET-${Math.floor(1040 + Math.random() * 8900)}`;
    setOrderNumber(num);
    setCheckoutStep('confirmed');
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Your order bag"
      onClick={handleClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#1F1F1F] text-[#F5F2F0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
          <div>
            <h2 className="font-display text-lg font-bold tracking-tight">
              {checkoutStep === 'confirmed'
                ? 'Order Confirmed'
                : checkoutStep === 'checkout'
                  ? 'Complete Order'
                  : 'Your Order Bag'}
            </h2>
            {checkoutStep === 'cart' ? (
              <p className="mt-0.5 text-xs text-[#8A8480]">
                {effectiveMode === 'delivery'
                  ? `Delivering to ${selectedZone.name} · ~${selectedZone.etaMinutes} mins`
                  : 'Ready for pickup at counter · ~15 mins'}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#2E2E2E] text-[#B5B0AC] transition-colors hover:bg-[#3A3A3A] hover:text-[#F5F2F0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {checkoutStep === 'confirmed' ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#A9D149]/15 text-[#A9D149]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <p className="text-xs font-medium text-[#A9D149]">Order {orderNumber}</p>
            <h3 className="font-display mt-2 text-2xl font-bold text-[#F5F2F0]">
              Fired on the wok
            </h3>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#B5B0AC]">
              {effectiveMode === 'delivery'
                ? `Our kitchen is preparing your dishes for ${selectedZone.name}. Estimated arrival in ${selectedZone.etaMinutes} minutes.`
                : 'Your takeaway order is in queue and will be ready for pickup in about 15 minutes.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setCheckoutStep('cart');
                onClose();
              }}
              className="mt-8 w-full rounded-lg bg-[#EFB0B8] px-5 py-3 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-[#F5C3CA]"
            >
              Back to Menu
            </button>
          </div>
        ) : checkoutStep === 'checkout' ? (
          <form onSubmit={handlePlaceOrder} className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#B5B0AC]">Full name</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="w-full rounded-lg border border-white/10 bg-[#2A2A2A] px-3.5 py-2.5 text-sm text-[#F5F2F0] placeholder:text-[#78726E]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#B5B0AC]">
                  Phone number
                </label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+91 98201 44210"
                  className="w-full rounded-lg border border-white/10 bg-[#2A2A2A] px-3.5 py-2.5 text-sm text-[#F5F2F0] placeholder:text-[#78726E]"
                />
              </div>
              {effectiveMode === 'delivery' ? (
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#B5B0AC]">
                    Street address ({selectedZone.name}, Mumbai)
                  </label>
                  <textarea
                    rows={3}
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Flat no., building name, road, landmark"
                    className="w-full rounded-lg border border-white/10 bg-[#2A2A2A] px-3.5 py-2.5 text-sm text-[#F5F2F0] placeholder:text-[#78726E]"
                  />
                </div>
              ) : null}

              <div className="rounded-xl border border-white/[0.08] bg-[#262626] p-4 text-sm">
                <div className="flex justify-between text-[#B5B0AC]">
                  <span>Items ({items.reduce((s, i) => s + i.quantity, 0)})</span>
                  <span className="tabular-nums">{formatINR(subtotal)}</span>
                </div>
                <div className="mt-2 flex justify-between text-[#B5B0AC]">
                  <span>{effectiveMode === 'delivery' ? 'Delivery fee' : 'Takeaway fee'}</span>
                  <span className="tabular-nums">
                    {deliveryFee === 0 ? 'Free' : formatINR(deliveryFee)}
                  </span>
                </div>
                <div className="mt-3 flex justify-between border-t border-white/[0.08] pt-3 font-semibold text-[#F5F2F0]">
                  <span>Total due (UPI / Card / COD)</span>
                  <span className="tabular-nums">{formatINR(total)}</span>
                </div>
              </div>

              {formError ? <p className="text-xs font-medium text-[#EFB0B8]">{formError}</p> : null}
            </div>

            <div className="flex gap-3 border-t border-white/[0.08] px-6 py-4">
              <button
                type="button"
                onClick={() => {
                  setCheckoutStep('cart');
                  setFormError('');
                }}
                className="rounded-lg border border-white/10 bg-[#2E2E2E] px-4 py-3 text-sm font-medium text-[#F5F2F0] transition-colors hover:bg-[#3A3A3A]"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 rounded-lg bg-[#EFB0B8] px-4 py-3 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-[#F5C3CA]"
              >
                Confirm Order · {formatINR(total)}
              </button>
            </div>
          </form>
        ) : (
          <>
            {/* Mode switcher */}
            <div className="border-b border-white/[0.08] px-6 py-3.5">
              <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#2A2A2A] p-1">
                <button
                  type="button"
                  onClick={() => onModeChange('delivery')}
                  className={`rounded-md py-2 text-xs font-semibold transition-colors ${
                    effectiveMode === 'delivery'
                      ? 'bg-[#EFB0B8] text-[#1A1A1A]'
                      : 'text-[#B5B0AC] hover:text-[#F5F2F0]'
                  }`}
                >
                  Delivery
                </button>
                <button
                  type="button"
                  onClick={() => onModeChange('takeaway')}
                  className={`rounded-md py-2 text-xs font-semibold transition-colors ${
                    effectiveMode === 'takeaway'
                      ? 'bg-[#EFB0B8] text-[#1A1A1A]'
                      : 'text-[#B5B0AC] hover:text-[#F5F2F0]'
                  }`}
                >
                  Takeaway
                </button>
              </div>

              {effectiveMode === 'delivery' && items.length > 0 ? (
                <div className="mt-3">
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#B5B0AC]">
                      <Truck className="h-3.5 w-3.5 text-[#A9D149]" aria-hidden="true" />
                      {remainingForFree === 0
                        ? 'Free delivery unlocked'
                        : `Add ${formatINR(remainingForFree)} for free delivery`}
                    </span>
                    <span className="tabular-nums text-[#8A8480]">
                      {formatINR(FREE_DELIVERY_THRESHOLD)}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[#333333]">
                    <div
                      className="h-full rounded-full bg-[#A9D149] transition-transform duration-300"
                      style={{ transform: `scaleX(${progressPct / 100})`, transformOrigin: 'left' }}
                    />
                  </div>
                </div>
              ) : null}
            </div>

            {/* Cart items list */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <ShoppingBag className="mb-3 h-10 w-10 text-[#5C5754]" aria-hidden="true" />
                  <p className="font-display text-base font-semibold text-[#F5F2F0]">
                    Your bag is empty
                  </p>
                  <p className="mt-1 max-w-xs text-sm text-[#8A8480]">
                    Add a few late-night favorites from Tonight&apos;s Cravings to get started.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-white/[0.06]">
                  {items.map((item) => (
                    <li key={item.cartId} className="flex gap-3.5 py-4 first:pt-1">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-16 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="truncate text-sm font-semibold text-[#F5F2F0]">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartId)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#8A8480] transition-colors hover:text-[#EFB0B8]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="mt-0.5 text-xs text-[#8A8480]">
                          {item.spice} spice{item.notes ? ` · ${item.notes}` : ''}
                        </p>
                        <div className="mt-2.5 flex items-center justify-between">
                          <span className="text-sm font-semibold tabular-nums text-[#F5F2F0]">
                            {formatINR(item.price * item.quantity)}
                          </span>
                          <div className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-[#2A2A2A] px-1.5 py-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.cartId, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="p-0.5 text-[#B5B0AC] hover:text-[#F5F2F0]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-5 text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.cartId, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="p-0.5 text-[#B5B0AC] hover:text-[#F5F2F0]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer totals & CTA */}
            {items.length > 0 ? (
              <div className="border-t border-white/[0.08] bg-[#1A1A1A] px-6 py-5">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#B5B0AC]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#B5B0AC]">
                    <span>
                      {effectiveMode === 'delivery'
                        ? `Delivery (${selectedZone.name})`
                        : 'Takeaway pickup'}
                    </span>
                    <span className="tabular-nums">
                      {deliveryFee === 0 ? 'Free' : formatINR(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-white/[0.08] pt-2.5 text-base font-bold text-[#F5F2F0]">
                    <span>Total</span>
                    <span className="tabular-nums">{formatINR(total)}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCheckoutStep('checkout')}
                  className="mt-4 w-full rounded-lg bg-[#EFB0B8] px-5 py-3 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-[#F5C3CA]"
                >
                  Proceed to Checkout
                </button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
