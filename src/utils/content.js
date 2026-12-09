// Helpers shared by every data-driven section.
// Content files use the same optional fields everywhere:
//   id (stable, unique), order (lower comes first), published (default true), featured (default false)

export const byOrder = (a, b) => (a.order ?? 9999) - (b.order ?? 9999);

export const isPublished = (item) => item.published !== false;

/** Only published items, sorted by `order`. */
export const selectPublished = (items = []) => items.filter(isPublished).slice().sort(byOrder);

export const hasValue = (value) => typeof value === 'string' && value.trim().length > 0;

/**
 * Published AND explicitly verified items, sorted by `order`.
 * Experience, certifications and achievements only appear when `verified: true`, so nothing
 * unconfirmed can be shown by accident.
 */
export const selectVerified = (items = []) => selectPublished(items).filter((item) => item.verified === true);
