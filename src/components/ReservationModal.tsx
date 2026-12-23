import { useState } from 'react';
import { Calendar, CheckCircle2, Users, X } from 'lucide-react';

export interface ReservationRecord {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seating: string;
}

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
  savedReservations?: ReservationRecord[];
  onConfirmReservation: (record: ReservationRecord) => void;
}

const TIME_SLOTS = ['6:30 PM', '7:30 PM', '8:30 PM', '9:30 PM', '11:00 PM', '12:30 AM'];
const SEATING_AREAS = ['Main Booth', "Chef's Counter", 'Outdoor Terrace'];

export function ReservationModal({
  open,
  onClose,
  savedReservations = [],
  onConfirmReservation,
}: ReservationModalProps) {
  const today = new Date().toISOString().split('T')[0];
  const [date, setDate] = useState(today);
  const [time, setTime] = useState('8:30 PM');
  const [guests, setGuests] = useState(2);
  const [seating, setSeating] = useState('Main Booth');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<ReservationRecord | null>(null);

  if (!open) return null;

  const handleClose = () => {
    setConfirmed(null);
    setError('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Please enter your name and phone number.');
      return;
    }
    const record: ReservationRecord = {
      id: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      seating,
    };
    setError('');
    setConfirmed(record);
    onConfirmReservation(record);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Reserve a table"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#222222] text-[#F5F2F0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight">
              {confirmed ? 'Table Reserved' : 'Reserve a Table'}
            </h2>
            <p className="mt-0.5 text-xs text-[#8A8480]">
              Open daily 11:00 AM – 2:00 AM · Walk-ins welcome
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close reservation dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#2E2E2E] text-[#B5B0AC] hover:bg-[#3A3A3A] hover:text-[#F5F2F0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {confirmed ? (
          <div className="px-6 py-10 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#A9D149]/15 text-[#A9D149]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <p className="text-xs font-medium text-[#A9D149]">Confirmation {confirmed.id}</p>
            <h3 className="font-display mt-2 text-2xl font-bold">
              See you at {confirmed.time}, {confirmed.name}
            </h3>
            <p className="mt-2 text-sm text-[#B5B0AC]">
              {confirmed.guests} guests · {confirmed.seating} · {confirmed.date}
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-7 w-full rounded-lg bg-[#EFB0B8] px-5 py-3 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-[#F5C3CA]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B5B0AC]">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Date
                </label>
                <input
                  type="date"
                  value={date}
                  min={today}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#2C2C2C] px-3 py-2.5 text-sm text-[#F5F2F0]"
                />
              </div>
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B5B0AC]">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  Party size
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full rounded-lg border border-white/10 bg-[#2C2C2C] px-3 py-2.5 text-sm text-[#F5F2F0]"
                >
                  {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                    <option key={n} value={n}>
                      {n === 8 ? '8+ guests' : `${n} ${n === 1 ? 'guest' : 'guests'}`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <span className="mb-1.5 block text-xs font-medium text-[#B5B0AC]">Time slot</span>
              <div className="grid grid-cols-3 gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTime(slot)}
                    className={`rounded-lg border py-2 text-xs font-semibold tabular-nums transition-colors ${
                      time === slot
                        ? 'border-[#EFB0B8] bg-[#EFB0B8] text-[#1A1A1A]'
                        : 'border-white/10 bg-[#2C2C2C] text-[#B5B0AC] hover:text-[#F5F2F0]'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="mb-1.5 block text-xs font-medium text-[#B5B0AC]">Seating</span>
              <div className="grid grid-cols-3 gap-2">
                {SEATING_AREAS.map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setSeating(area)}
                    className={`rounded-lg border py-2 text-xs font-semibold transition-colors ${
                      seating === area
                        ? 'border-[#EFB0B8] bg-[#EFB0B8]/15 text-[#EFB0B8]'
                        : 'border-white/10 bg-[#2C2C2C] text-[#B5B0AC] hover:text-[#F5F2F0]'
                    }`}
                  >
                    {area}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-lg border border-white/10 bg-[#2C2C2C] px-3.5 py-2.5 text-sm text-[#F5F2F0] placeholder:text-[#78726E]"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone number"
                className="w-full rounded-lg border border-white/10 bg-[#2C2C2C] px-3.5 py-2.5 text-sm text-[#F5F2F0] placeholder:text-[#78726E]"
              />
            </div>

            {error ? <p className="text-xs font-medium text-[#EFB0B8]">{error}</p> : null}

            <button
              type="submit"
              className="w-full rounded-lg bg-[#EFB0B8] px-5 py-3 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-[#F5C3CA]"
            >
              Confirm Table Reservation
            </button>

            {savedReservations.length > 0 ? (
              <div className="border-t border-white/[0.08] pt-3.5">
                <p className="mb-2 text-xs font-medium text-[#8A8480]">
                  Recent saved booking
                </p>
                <div className="flex items-center justify-between rounded-lg bg-[#2A2A2A] px-3 py-2 text-xs text-[#D5D0CC]">
                  <span className="truncate font-medium">
                    {savedReservations[0].name} · {savedReservations[0].seating}
                  </span>
                  <span className="shrink-0 tabular-nums text-[#A9D149]">
                    {savedReservations[0].date} · {savedReservations[0].time}
                  </span>
                </div>
              </div>
            ) : null}
          </form>
        )}
      </div>
    </div>
  );
}
