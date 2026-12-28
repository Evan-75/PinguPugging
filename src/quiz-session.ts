import type { ThemeCard } from './types';

export type Rating = 'easy' | 'unsure' | 'hard';

/** Holds only the current session. Starting a session clears all ratings. */
export class QuizSession {
  private cards: ThemeCard[] = [];
  private deck: ThemeCard[] = [];
  private pending: { card: ThemeCard; after: number }[] = [];
  private repeats = new Map<string, number>();
  private lastId?: string;
  private order: 'random' | 'ascending' = 'random';
  private ratingsEnabled = false;

  reset(cards: ThemeCard[], order: 'random' | 'ascending', ratingsEnabled: boolean): void {
    this.cards = [...cards];
    this.order = order;
    this.ratingsEnabled = ratingsEnabled;
    this.pending = [];
    this.repeats.clear();
    this.lastId = undefined;
    this.deck = this.makeDeck();
  }

  get size(): number { return this.cards.length; }

  next(): ThemeCard | undefined {
    if (!this.cards.length) return undefined;
    this.pending.forEach((entry) => entry.after--);
    const dueIndex = this.ratingsEnabled
      ? this.pending.findIndex((entry) => entry.after <= 0 && (entry.card.id !== this.lastId || this.cards.length === 1))
      : -1;
    let card: ThemeCard | undefined;
    if (dueIndex >= 0) {
      card = this.pending.splice(dueIndex, 1)[0].card;
    } else {
      if (!this.deck.length) this.deck = this.makeDeck();
      if (this.deck.length > 1 && this.deck[0].id === this.lastId) {
        [this.deck[0], this.deck[1]] = [this.deck[1], this.deck[0]];
      }
      card = this.deck.shift();
    }
    this.lastId = card?.id;
    return card;
  }

  rate(card: ThemeCard, rating: Rating): void {
    if (!this.ratingsEnabled) return;
    this.pending = this.pending.filter((entry) => entry.card.id !== card.id);
    const count = this.repeats.get(card.id) ?? 0;
    if (rating === 'easy' || count >= 3) return;
    this.repeats.set(card.id, count + 1);
    this.pending.push({ card, after: rating === 'hard' ? 2 : 5 });
  }

  private makeDeck(): ThemeCard[] {
    const deck = [...this.cards];
    if (this.order === 'ascending') {
      return deck.sort((a, b) => a.id.localeCompare(b.id, 'nb', { numeric: true }));
    }
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  }
}
