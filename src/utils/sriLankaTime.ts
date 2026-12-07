export interface SriLankaStatus {
  isOpen: boolean;
  formattedTime: string;
  weekday: string;
}

export function getSriLankaStatus(): SriLankaStatus {
  const now = new Date();

  const slFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Colombo',
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const parts = slFormatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';

  const hour24 = parseInt(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Colombo',
      hour: 'numeric',
      hour12: false,
    }).format(now),
    10
  );
  const minute = parseInt(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Colombo',
      minute: 'numeric',
    }).format(now),
    10
  );

  const normalizedHour = hour24 === 24 ? 0 : hour24;
  const currentMinutes = normalizedHour * 60 + minute;

  // Mon-Thu: 11:00 AM - 9:30 PM; Fri: 11:00 AM - 10:00 PM; Sat-Sun: 10:00 AM - 10:00 PM
  let openMinutes = 11 * 60;
  let closeMinutes = 21 * 60 + 30;

  if (weekday === 'Fri') {
    openMinutes = 11 * 60;
    closeMinutes = 22 * 60;
  } else if (weekday === 'Sat' || weekday === 'Sun') {
    openMinutes = 10 * 60;
    closeMinutes = 22 * 60;
  }

  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;
  const formattedTime = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Colombo',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  return { isOpen, formattedTime, weekday };
}

export function getTodayIsoDate(): string {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}
