export interface NewsletterSubscriptionResponse {
  success: boolean;
  alreadySubscribed?: boolean;
  message?: string;
}

export async function subscribeToNewsletter(
  email: string,
  source: 'footer' | 'blogs',
  website = '',
): Promise<NewsletterSubscriptionResponse> {
  const response = await fetch('/api/subscribe-newsletter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, source, website }),
  });

  let payload: Partial<NewsletterSubscriptionResponse> & { error?: string } = {};
  try {
    payload = await response.json();
  } catch {
    payload = {};
  }

  if (!response.ok) {
    throw new Error(payload.error || 'Could not subscribe. Please try again.');
  }

  if (payload.success !== true) {
    throw new Error(payload.error || 'Could not subscribe. Please try again.');
  }

  return {
    success: true,
    alreadySubscribed: payload.alreadySubscribed,
    message: payload.message,
  };
}
