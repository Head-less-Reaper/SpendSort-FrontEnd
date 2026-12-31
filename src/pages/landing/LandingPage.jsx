import { useLayoutEffect, useRef } from 'react';
import { LandingNav } from './sections/LandingNav.jsx';
import { Hero } from './sections/Hero.jsx';
import { LaptopPreview } from './sections/LaptopPreview.jsx';
import { AlertSorting } from './sections/AlertSorting.jsx';
import { SavingsStory } from './sections/SavingsStory.jsx';
import { MonthlyReceipt } from './sections/MonthlyReceipt.jsx';
import { Features } from './sections/Features.jsx';
import { Privacy } from './sections/Privacy.jsx';
import { Details } from './sections/Details.jsx';
import { GetStarted } from './sections/GetStarted.jsx';
import { LandingFooter } from './sections/LandingFooter.jsx';
import { startLandingAnimations } from './landingAnimations.js';
import './landing.css';

const pageHead = {
  title: 'SpendSort — The free expense tracker that sorts itself',
  description:
    'SpendSort is a free, private expense tracker for the web. Paste a payment alert and it sorts your spending in rupees. No ads, free sign-up.',
  themeColor: '#1D1D1F',
  icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='15' fill='%2330D158'/%3E%3Cpath d='M20 17h24M20 26h24M23 17c15 0 15 18 0 18h-3l16 14' fill='none' stroke='%23fff' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E",
};

// Swaps in the landing page's tab title, icon and meta tags. Returns a function that restores the app's own.
const applyPageHead = () => {
  const title = document.title;
  document.title = pageHead.title;
  const restore = [
    ['meta[name="description"]', 'content', pageHead.description],
    ['meta[name="theme-color"]', 'content', pageHead.themeColor],
    ['link[rel="icon"]', 'href', pageHead.icon],
  ].map(([selector, attribute, value]) => {
    const el = document.querySelector(selector);
    const previous = el.getAttribute(attribute);
    el.setAttribute(attribute, value);
    return () => el.setAttribute(attribute, previous);
  });
  return () => {
    document.title = title;
    restore.forEach((undo) => undo());
  };
};

export const LandingPage = () => {
  const pageRef = useRef(null);

  // A layout effect, so the animations are set up before the first paint.
  useLayoutEffect(() => {
    document.documentElement.classList.add('finch-page');
    const restoreHead = applyPageHead();
    const stopAnimations = startLandingAnimations(pageRef.current);
    return () => {
      stopAnimations();
      restoreHead();
      document.documentElement.classList.remove('finch-page');
    };
  }, []);

  return (
    <div className="finch" id="top" ref={pageRef}>
      <LandingNav />
      <main>
        <Hero />
        <LaptopPreview />
        <AlertSorting />
        <SavingsStory />
        <MonthlyReceipt />
        <Features />
        <Privacy />
        <Details />
        <GetStarted />
      </main>
      <LandingFooter />
    </div>
  );
};

export default LandingPage;
