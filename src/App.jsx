import { useCallback, useEffect, useState } from 'react';
import { Navigation } from './components/layout/Navigation';
import { MusicToggle } from './components/layout/MusicToggle';
import { OpeningInvitation } from './sections/01-OpeningInvitation/OpeningInvitation';
import { WeddingHero } from './sections/02-WeddingHero/WeddingHero';
import { WeddingInvitation } from './sections/03-WeddingInvitation/WeddingInvitation';
import { MeetTheCouple } from './sections/04-MeetTheCouple/MeetTheCouple';
import { WeddingCountdown } from './sections/05-WeddingCountdown/WeddingCountdown';
import { WeddingCelebrations } from './sections/06-WeddingCelebrations/WeddingCelebrations';
import { CeremonyDetails } from './sections/07-CeremonyDetails/CeremonyDetails';
import { VenueDirections } from './sections/08-VenueDirections/VenueDirections';
import { WeddingGallery } from './sections/09-WeddingGallery/WeddingGallery';
import { RsvpThankYou } from './sections/10-RsvpThankYou/RsvpThankYou';

export default function App() {
  // Dev convenience: add ?skip-intro to the URL to bypass the opening overlay while refining.
  const [opened, setOpened] = useState(
    () => import.meta.env.DEV && new URLSearchParams(window.location.search).has('skip-intro'),
  );

  const handleOpened = useCallback(() => {
    setOpened(true);
  }, []);

  // Once the invitation is open, land on a shared deep link (e.g. #rsvp) or the top.
  useEffect(() => {
    if (!opened) return;
    const target = window.location.hash && document.querySelector(window.location.hash);
    requestAnimationFrame(() => {
      if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
      else window.scrollTo(0, 0);
      document.getElementById('main')?.focus({ preventScroll: true });
    });
  }, [opened]);

  return (
    <>
      {opened && (
        <a href="#main" className="skip-link">
          Skip to content
        </a>
      )}

      {/* 01 — Opening Invitation (overlay until opened) */}
      {!opened && <OpeningInvitation onOpened={handleOpened} />}

      <Navigation visible={opened} />

      <main id="main" tabIndex={-1} aria-hidden={!opened || undefined} style={{ outline: 'none' }}>
        <WeddingHero ready={opened} />
        <WeddingInvitation />
        <MeetTheCouple />
        <WeddingCountdown />
        <WeddingCelebrations />
        <CeremonyDetails />
        <VenueDirections />
        <WeddingGallery />
        <RsvpThankYou />
      </main>

      <MusicToggle visible={opened} />
    </>
  );
}
