// Where newsletter sign-ups go. Server-only: called from the subscribe server action.

export class NewsletterNotConfiguredError extends Error {}

/**
 * Add an email to the mailing list.
 * TODO: connect the chosen provider here (see README → Newsletter).
 */
export async function addSubscriber(email: string): Promise<void> {
  void email;
  throw new NewsletterNotConfiguredError("No newsletter provider connected yet.");
}
