export type Inquiry = { name: string; contact: string; subject: string; message: string; website: string };
export type Errors = Partial<Record<keyof Inquiry, string>>;
export function validateInquiry(values: Inquiry, options: readonly string[]): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2 || values.name.trim().length > 100) errors.name = 'Podaj imię lub nazwę firmy (od 2 do 100 znaków).';
  const contact = values.contact.trim();
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const digits = contact.replace(/\D/g, '');
  const phone = /^\+?[\d\s().-]+$/.test(contact) && digits.length >= 7 && digits.length <= 15;
  if (contact.length > 150 || (!email && !phone)) errors.contact = 'Wpisz poprawny adres e-mail lub numer telefonu.';
  if (!options.includes(values.subject)) errors.subject = 'Wybierz rodzaj projektu.';
  if (values.message.length > 2000) errors.message = 'Wiadomość może mieć maksymalnie 2000 znaków.';
  return errors;
}
export function safeHttpUrl(value: string): string | undefined {
  try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password ? url.href : undefined; } catch { return undefined; }
}
export function mailtoLink(email: string, values: Inquiry): string {
  return `mailto:${encodeURIComponent(email).replace(/%40/g, '@')}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(`Imię / firma: ${values.name}\nKontakt: ${values.contact}\n\n${values.message}`)}`;
}

/** Adres projektu może być bezwzględny HTTP(S) lub względny względem portfolio. */
export function safeDemoUrl(value: string): string | undefined {
  const input = value.trim();
  if (!input || /[\u0000-\u0020\u007f\\]/.test(input) || input.startsWith('//') || /^[?#]/.test(input)) return undefined;
  if (/^[a-z][a-z\d+.-]*:/i.test(input)) return safeHttpUrl(input);
  try {
    const base = 'https://portfolio.invalid/';
    return new URL(input, base).origin === new URL(base).origin ? input : undefined;
  } catch { return undefined; }
}
