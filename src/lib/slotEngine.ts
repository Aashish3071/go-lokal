import { OperatingHours, AppointmentBooking } from '@/types';

export interface TimeSlotOption {
  time: string; // e.g. "11:30"
  period: 'Morning' | 'Afternoon' | 'Evening';
  isAvailable: boolean;
  reason?: string;
  stylistId?: string;
}

export function generateTimeSlotsForDate(
  dateStr: string, // YYYY-MM-DD
  operatingHours: OperatingHours,
  existingBookings: AppointmentBooking[],
  totalDurationMinutes: number,
  stylistId: string = 'any',
  isWalkInPaused: boolean = false
): TimeSlotOption[] {
  if (isWalkInPaused) {
    return [];
  }

  const [openHour, openMinute] = operatingHours.open.split(':').map(Number);
  const [closeHour, closeMinute] = operatingHours.close.split(':').map(Number);

  const openMinutes = openHour * 60 + openMinute;
  const closeMinutes = closeHour * 60 + closeMinute;

  const interval = 15; // 15-minute slot intervals
  const slots: TimeSlotOption[] = [];

  // Filter bookings for this date and matching stylist (if not 'any')
  const dateBookings = existingBookings.filter(b => {
    if (b.date !== dateStr || b.bookingStatus === 'CANCELLED') return false;
    if (stylistId !== 'any' && b.stylistId !== 'any' && b.stylistId !== stylistId) return false;
    return true;
  });

  for (let m = openMinutes; m + totalDurationMinutes <= closeMinutes; m += interval) {
    const hour = Math.floor(m / 60);
    const minute = m % 60;
    const timeFormatted = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;

    // Period tag
    let period: 'Morning' | 'Afternoon' | 'Evening' = 'Morning';
    if (hour >= 12 && hour < 17) {
      period = 'Afternoon';
    } else if (hour >= 17) {
      period = 'Evening';
    }

    // Check collision
    const slotStart = m;
    const slotEnd = m + totalDurationMinutes;

    let isAvailable = true;
    for (const b of dateBookings) {
      const [bHour, bMinute] = b.timeSlot.split(':').map(Number);
      const bStart = bHour * 60 + bMinute;
      const bEnd = bStart + b.totalDurationMinutes;

      // Overlap check
      if (slotStart < bEnd && slotEnd > bStart) {
        isAvailable = false;
        break;
      }
    }

    slots.push({
      time: timeFormatted,
      period,
      isAvailable,
    });
  }

  return slots;
}
