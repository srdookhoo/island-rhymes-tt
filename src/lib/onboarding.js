import { Sparkles, BookOpen, Volume2, Award, History } from 'lucide-react';

export const TOUR_KEY = 'ir-tour-v1';
export const TOUR_EVENT = 'ir:start-tour';

export const TOUR_STEPS = [
  {
    Icon: Sparkles,
    title: 'Welcome to Island Rhymes T&T',
    body: 'A library of Caribbean stories written in rhyme — read them yourself, or let each one read itself aloud.',
  },
  {
    Icon: BookOpen,
    title: 'Stories for every age',
    body: 'Three reading stages: Infants, Toddlers and Young Readers. Tap any cover to open the book.',
  },
  {
    Icon: Volume2,
    title: 'Read to me',
    body: 'Inside a story, tap Read to me and the pages narrate themselves, turning on their own while each word lights up as it is spoken.',
  },
  {
    Icon: Award,
    title: 'Collect island badges',
    body: 'Finish a story to earn a T&T flora-and-fauna medal. Your collection lives in the Badges tab.',
  },
  {
    Icon: History,
    title: 'Your reading shelf',
    body: 'Every story you open is saved in History, so little readers can pick up right where they left off.',
  },
];

export function hasSeenTour() {
  try {
    return localStorage.getItem(TOUR_KEY) === 'done';
  } catch {
    return true;
  }
}

export function markTourSeen() {
  try {
    localStorage.setItem(TOUR_KEY, 'done');
  } catch {
    /* storage unavailable */
  }
}

export function startTour() {
  window.dispatchEvent(new Event(TOUR_EVENT));
}