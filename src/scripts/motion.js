import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis = null;
let tickerFn = null;
let ctx = null;
let scrollHandler = null;

/* Wrap each word of an element so it can slide up from behind a mask. */
function splitWords(el) {
  const text = el.textContent.trim().replace(/\s+/g, ' ');
  el.setAttribute('aria-label', text);
  el.textContent = '';
  const words = text.split(' ');
  words.forEach((word, i) => {
    const outer = document.createElement('span');
    outer.className = 'w';
    outer.setAttribute('aria-hidden', 'true');
    const inner = document.createElement('span');
    inner.className = 'wi';
    inner.textContent = word;
    outer.appendChild(inner);
    el.appendChild(outer);
    if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
  });
  return el.querySelectorAll('.wi');
}

/* Smooth, inertial scrolling for mouse and trackpad. Touch screens keep native scrolling. */
function startSmoothScroll() {
  if (lenis) return;
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });
  lenis.on('scroll', ScrollTrigger.update);
  tickerFn = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(tickerFn);
  gsap.ticker.lagSmoothing(0);
}

/* The hero diagram: boxes appear in order, connectors draw, then a dot travels the flow. */
function buildFlow(svg) {
  if (!svg) return;
  const nodes = gsap.utils.toArray(svg.querySelectorAll('.node'));
  const boxes = gsap.utils.toArray(svg.querySelectorAll('.node .box'));
  const lines = gsap.utils.toArray(svg.querySelectorAll('.link .line'));
  const heads = gsap.utils.toArray(svg.querySelectorAll('.link .head'));
  const dot = svg.querySelector('.dot');

  gsap.set(lines, {
    strokeDasharray: (i, el) => el.getTotalLength(),
    strokeDashoffset: (i, el) => el.getTotalLength(),
  });
  gsap.set(heads, { opacity: 0 });

  const intro = gsap.timeline({ delay: 0.9 });
  nodes.forEach((node, i) => {
    const at = i * 0.5;
    intro.fromTo(node, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, at);
    if (lines[i]) {
      intro.to(lines[i], { strokeDashoffset: 0, duration: 0.3, ease: 'power1.inOut' }, at + 0.4);
      intro.to(heads[i], { opacity: 1, duration: 0.2 }, at + 0.65);
    }
  });

  // Gaps between boxes, top and bottom y of each connector.
  const gaps = [[74, 108], [160, 194], [246, 270]];
  const loop = gsap.timeline({ repeat: -1, repeatDelay: 1.6, paused: true });
  gaps.forEach(([from, to], i) => {
    loop.set(dot, { attr: { cy: from }, opacity: 0 });
    loop.to(dot, { opacity: 1, duration: 0.15 });
    loop.to(dot, { attr: { cy: to }, duration: 0.5, ease: 'power1.inOut' });
    loop.to(dot, { opacity: 0, duration: 0.15 });
    loop.fromTo(boxes[i + 1], { scale: 1 }, { scale: 1.02, duration: 0.18, yoyo: true, repeat: 1, transformOrigin: '50% 50%' });
  });

  let introDone = false;
  let inView = true;
  intro.eventCallback('onComplete', () => {
    introDone = true;
    if (inView) loop.play();
  });
  ScrollTrigger.create({
    trigger: svg,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (self) => {
      inView = self.isActive;
      if (!introDone) return;
      if (inView) loop.play();
      else loop.pause();
    },
  });
}

function heroIntro(root) {
  const hero = root.querySelector('.hero');
  if (!hero) return false;

  const h1 = hero.querySelector('h1');
  const words = splitWords(h1);
  gsap.set(h1, { visibility: 'visible' });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.fromTo(hero.querySelector('.eyebrow'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7 })
    .fromTo(words, { yPercent: 115 }, { yPercent: 0, duration: 1, ease: 'power4.out', stagger: 0.08 }, '-=0.4')
    .fromTo(hero.querySelector('.lead'), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.55')
    .fromTo(
      hero.querySelectorAll('.btn-row .btn'),
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 },
      '-=0.5'
    )
    .fromTo(hero.querySelector('.hero-art'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1 }, '-=1.1');

  buildFlow(hero.querySelector('.hero-art svg'));

  // A slight upward drift of the diagram while the hero scrolls away (large screens only).
  if (window.innerWidth > 900) {
    gsap.to(hero.querySelector('.hero-art'), {
      yPercent: -5,
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
    });
  }
  return true;
}

export function init(root = document) {
  if (prefersReduced) return;
  startSmoothScroll();

  const header = document.querySelector('.site-header');
  if (header && !scrollHandler) {
    scrollHandler = () => header.classList.toggle('scrolled', window.scrollY > 24);
    window.addEventListener('scroll', scrollHandler, { passive: true });
    scrollHandler();
  }

  ctx = gsap.context(() => {
    // Thin progress line across the top of the page.
    const bar = document.querySelector('.progress');
    if (bar) {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.3,
          },
        }
      );
    }

    const isHome = heroIntro(root);

    if (!isHome) {
      const head = root.querySelector('.page-head .wrap');
      if (head) {
        gsap.fromTo(
          head.children,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1 }
        );
      }
    }

    // Single elements fade up as they enter the screen.
    gsap.utils.toArray(root.querySelectorAll('[data-reveal]')).forEach((el) => {
      gsap.set(el, { y: 28 });
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });

    // Groups (cards, lists, call-to-action) arrive one after another.
    gsap.utils.toArray(root.querySelectorAll('[data-stagger]')).forEach((group) => {
      const kids = gsap.utils.toArray(group.children);
      gsap.set(kids, { y: 28 });
      gsap.to(kids, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.09,
        scrollTrigger: { trigger: group, start: 'top 86%', once: true },
      });
    });

    // Process steps: the line fills while scrolling and each step lights up in turn.
    gsap.utils.toArray(root.querySelectorAll('.steps')).forEach((list) => {
      gsap.fromTo(
        list,
        { '--p': 0 },
        {
          '--p': 1,
          ease: 'none',
          scrollTrigger: { trigger: list, start: 'top 70%', end: 'bottom 55%', scrub: true },
        }
      );
      gsap.utils.toArray(list.querySelectorAll('li')).forEach((li) => {
        ScrollTrigger.create({
          trigger: li,
          start: 'top 68%',
          onEnter: () => li.classList.add('on'),
          onLeaveBack: () => li.classList.remove('on'),
        });
      });
    });
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

export function destroy() {
  if (ctx) ctx.revert();
  ctx = null;
  ScrollTrigger.getAll().forEach((t) => t.kill());
  if (scrollHandler) {
    window.removeEventListener('scroll', scrollHandler);
    scrollHandler = null;
  }
}

// BOOT-START
try {
  init(document);
  window.__motionReady = true;
} catch (error) {
  console.error('Motion could not start', error);
}
// BOOT-END
