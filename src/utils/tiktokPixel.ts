/**
 * TikTok Pixel utility — Pixel ID: D785NLJC77U97CC2V4S0
 * Centralizes all event firing to prevent duplicates and keep logic consistent.
 */

declare global {
  interface Window {
    ttq?: {
      track: (event: string, params?: Record<string, unknown>) => void;
      page: () => void;
      identify: (params: Record<string, unknown>) => void;
    };
  }
}

function generateEventId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function ttq() {
  return window.ttq;
}

/** Fire ViewContent — product/offer/VSL page view */
export function pixelViewContent(params?: {
  content_type?: string;
  content_ids?: string[];
  description?: string;
  value?: number;
  currency?: string;
}) {
  ttq()?.track('ViewContent', {
    event_id: generateEventId(),
    content_type: params?.content_type ?? 'product',
    content_ids: params?.content_ids ?? [],
    description: params?.description ?? '',
    value: params?.value ?? 0,
    currency: params?.currency ?? 'BRL',
  });
}

/** Fire Search — when user performs a search */
export function pixelSearch(searchString: string) {
  ttq()?.track('Search', {
    event_id: generateEventId(),
    search_string: searchString,
  });
}

/** Fire AddToCart — when user clicks intent-to-buy buttons */
export function pixelAddToCart(params?: {
  content_type?: string;
  content_ids?: string[];
  quantity?: number;
  value?: number;
  currency?: string;
  description?: string;
}) {
  ttq()?.track('AddToCart', {
    event_id: generateEventId(),
    content_type: params?.content_type ?? 'product',
    content_ids: params?.content_ids ?? [],
    quantity: params?.quantity ?? 1,
    value: params?.value ?? 0,
    currency: params?.currency ?? 'BRL',
    description: params?.description ?? '',
  });
}

/** Fire InitiateCheckout — when checkout step is entered */
export function pixelInitiateCheckout(params?: {
  content_type?: string;
  content_ids?: string[];
  value?: number;
  currency?: string;
  description?: string;
}) {
  ttq()?.track('InitiateCheckout', {
    event_id: generateEventId(),
    content_type: params?.content_type ?? 'product',
    content_ids: params?.content_ids ?? [],
    value: params?.value ?? 0,
    currency: params?.currency ?? 'BRL',
    description: params?.description ?? '',
  });
}

/** Fire AddPaymentInfo — when user selects/clicks PIX payment */
export function pixelAddPaymentInfo(params?: {
  value?: number;
  currency?: string;
  description?: string;
}) {
  ttq()?.track('AddPaymentInfo', {
    event_id: generateEventId(),
    value: params?.value ?? 0,
    currency: params?.currency ?? 'BRL',
    description: params?.description ?? '',
  });
}

/** Fire Purchase — ONLY after confirmed payment (thank-you page) */
export function pixelPurchase(params?: {
  content_type?: string;
  content_ids?: string[];
  quantity?: number;
  value?: number;
  currency?: string;
  description?: string;
}) {
  ttq()?.track('Purchase', {
    event_id: generateEventId(),
    content_type: params?.content_type ?? 'product',
    content_ids: params?.content_ids ?? [],
    quantity: params?.quantity ?? 1,
    value: params?.value ?? 0,
    currency: params?.currency ?? 'BRL',
    description: params?.description ?? '',
  });
}
