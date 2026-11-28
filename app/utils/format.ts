const INITIALS_LENGTH = 2

// Zona waktu dipatok supaya hasil di server dan di browser selalu sama.
const LONG_DATE = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'full',
  timeZone: 'Asia/Jakarta',
})

/** Contoh: "Sabtu, 28 November 2026". */
export function formatLongDate(date: Date = new Date()): string {
  return LONG_DATE.format(date)
}

/** Dua huruf awal dari kata-kata pertama nama. Contoh: "Rina Radiografer" menjadi "RR". */
export function getInitials(name: string): string {
  return name
    .trim()
    .split(' ')
    .filter(Boolean)
    .slice(0, INITIALS_LENGTH)
    .map((word) => word.charAt(0).toUpperCase())
    .join('')
}
