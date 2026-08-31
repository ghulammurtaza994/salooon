// Single source of truth for the salon's booking/contact number.
// Local format (as given to customers): 0337 6184616
// International format required by wa.me links: country code 92 (Pakistan) + number without the leading 0.
export const PHONE_LOCAL = '0337 6184616';
export const PHONE_INTL = '923376184616';

/**
 * Builds a wa.me link that opens WhatsApp with a pre-filled message.
 * @param {string} customMessage - optional override for the default booking message
 */
export function buildWhatsAppLink(customMessage) {
  const message =
    customMessage || 'Hello, I would like to book an appointment at your salon.';
  return `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(message)}`;
}

/**
 * Opens WhatsApp in a new tab with a pre-filled message.
 * Used by every "Book Appointment" / "Book Now" / "WhatsApp Us" action on the site.
 */
export function openWhatsAppBooking(customMessage) {
  window.open(buildWhatsAppLink(customMessage), '_blank', 'noopener,noreferrer');
}
