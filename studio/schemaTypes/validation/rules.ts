// Publishing rules as pure functions, so they can be tested without a Studio.
// Each returns true, or the message shown to the editor.

export type Verdict = true | string;

const safeProtocols = ['https:', 'mailto:', 'tel:'];
const reservedSlugs = ['dev'];

export function mustBeTrue(message: string) {
  return (value: unknown): Verdict => value === true || message;
}

export function clientApproval(client: unknown, approved: unknown): Verdict {
  const named = typeof client === 'string' && client.trim() !== '';
  return (
    !named ||
    approved === true ||
    'Approve the client name or remove it. Published fields are public.'
  );
}

export function projectSlug(value: { current?: string } | undefined): Verdict {
  const slug = value?.current;
  if (!slug) return true; // "required" is a separate rule
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return 'Use lowercase letters, numbers and single hyphens.';
  }
  return !reservedSlugs.includes(slug) || `"${slug}" is a reserved address.`;
}

const publishedId = (id: string) => id.replace(/^drafts\./, '');

export function notSelfRelated(
  references: { _ref?: string }[] | undefined,
  documentId: string | undefined,
): Verdict {
  if (!documentId) return true;
  const own = publishedId(documentId);
  return (
    !(references ?? []).some((r) => r._ref && publishedId(r._ref) === own) ||
    'A project cannot be related to itself.'
  );
}

/** https, mailto, tel, or an address within this site. */
export function safeHref(value: unknown): Verdict {
  if (value === undefined || value === '') return true;
  const message =
    'Use an https, mailto or tel address, or a path such as /work.';
  if (typeof value !== 'string' || /[\s\\]/.test(value)) return message;
  if (value.startsWith('/')) return !value.startsWith('//') || message;
  const protocol = /^[a-z][a-z0-9+.-]*:/i.exec(value)?.[0].toLowerCase();
  return Boolean(protocol && safeProtocols.includes(protocol)) || message;
}

export function httpsUrl(value: unknown): Verdict {
  if (value === undefined || value === '') return true;
  return (
    (typeof value === 'string' && /^https:\/\/[^\s/]+\S*$/.test(value)) ||
    'Use a full https address.'
  );
}

export interface DateRange {
  startDate?: string | undefined;
  endDate?: string | undefined;
  ongoing?: boolean | undefined;
  current?: boolean | undefined;
}

/** Shared by project durations (`ongoing`) and experience (`current`). */
export function consistentDates(value: DateRange | undefined): Verdict {
  if (!value?.endDate) return true;
  if (value.ongoing || value.current) {
    return 'Remove the end date, or untick ongoing or current.';
  }
  return (
    !value.startDate ||
    value.endDate >= value.startDate ||
    'The end date is before the start date.'
  );
}

export function confirmedWhenShown(
  confirmed: unknown,
  shown: unknown,
): Verdict {
  return (
    shown !== true ||
    confirmed === true ||
    'Confirm this skill before showing it as expertise.'
  );
}

export function altWhenImageChosen(
  value: { asset?: unknown; alt?: string } | undefined,
): Verdict {
  if (!value?.asset) return true;
  return Boolean(value.alt?.trim()) || 'Describe the image in the alt text.';
}

/** A stated role must be confirmed. No role needs no confirmation. */
export function roleConfirmation(role: unknown, confirmed: unknown): Verdict {
  const stated = typeof role === 'string' && role.trim() !== '';
  return !stated || confirmed === true || 'Confirm your role or remove it.';
}

export function hexColour(value: unknown): Verdict {
  if (value === undefined || value === '') return true;
  return (
    (typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)) ||
    'Use a six-digit hex colour.'
  );
}
