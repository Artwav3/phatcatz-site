import { SITE } from './site';

export type FaqItem = { q: string; a: string };

export const FAQS: FaqItem[] = [
  {
    q: 'Where can I park?',
    a: 'There is a small lot behind the building and street parking on Kensington Ave. It can get tight at peak times, so carpooling or arriving a little early helps.',
  },
  {
    q: 'What time is Sunday brunch?',
    a: 'Every Sunday from 12:00 noon to 3:30 PM. The kitchen serves the brunch menu alongside the full menu until 6 PM. Holiday hours can differ, so call ahead on holiday weekends.',
  },
  {
    q: 'Can I order pickup or delivery?',
    a: `Yes. Call ${SITE.phoneDisplay} for pickup, order online through PhatCatz’s online store, or use DoorDash or Uber Eats for delivery. Prices on third-party apps can be higher than the restaurant’s online menu.`,
  },
  {
    q: 'Do you take groups or catering?',
    a: 'PhatCatz is good for groups and offers catering and family-style meals, including 12-piece and 16-piece fried chicken meals and the Family Pack. For a big party, call ahead so the kitchen can plan for you.',
  },
  {
    q: 'Is there a full bar?',
    a: 'Yes. The bar serves beer, wine, cocktails, and mixed drinks, including mimosas at Sunday brunch. Ask your server about frozen drinks and seasonal specials.',
  },
  {
    q: 'Do you have meatless options?',
    a: 'There are salads and plenty of vegetable sides such as cabbage, green beans, yams, mac-n-cheese, and cornbread. Some sides are seasoned with meat, so tell your server about dietary needs and they will help you choose.',
  },
  {
    q: 'Are the prices on this site current?',
    a: `Dinner menu prices match PhatCatz’s online ordering menu, and brunch prices come from the printed brunch menu (both checked December 2026). Prices and hours can change. Call ${SITE.phoneDisplay} to confirm before you order.`,
  },
];
