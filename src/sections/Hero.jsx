import { ArrowRight, BrainCircuit, Clapperboard, Cpu, LayoutTemplate, Send, ShoppingBag, UsersRound, Workflow } from 'lucide-react';
import { siFlutter } from 'simple-icons';
import { hero } from '../data/portfolio.js';
import Button from '../components/Button.jsx';
import HeroLaptop from '../components/HeroLaptop.jsx';

// Icons for hero.services and hero.disciplines (keys are set in portfolio.js).
// Flutter's mark, drawn in the card's gold like the Lucide icons beside it.
function FlutterIcon({ size = 16, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...props}>
      <path d={siFlutter.path} />
    </svg>
  );
}

const ICONS = {
  flutter: FlutterIcon,
  ai: BrainCircuit,
  lead: UsersRound,
  commerce: ShoppingBag,
  design: LayoutTemplate,
  video: Clapperboard,
  automation: Workflow,
  models: Cpu,
};

const external = { target: '_blank', rel: 'noopener noreferrer' };
const linkProps = (href) => (href.startsWith('http') ? external : {});

// Thin flowing curves across the upper background.
function HeroLines() {
  return (
    <svg className="hero__lines" viewBox="0 0 1200 520" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d4b37a" stopOpacity="0" />
          <stop offset="0.35" stopColor="#d4b37a" stopOpacity="0.55" />
          <stop offset="0.7" stopColor="#a9a39a" stopOpacity="0.3" />
          <stop offset="1" stopColor="#a9a39a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#hero-line)" vectorEffect="non-scaling-stroke">
        <path d="M-40 150 C200 20 420 0 640 100 S1000 260 1240 60" strokeOpacity="0.9" vectorEffect="non-scaling-stroke" />
        <path d="M-40 210 C230 80 450 70 680 160 S1020 300 1240 130" strokeOpacity="0.6" vectorEffect="non-scaling-stroke" />
        <path d="M-40 90 C170 -10 370 -40 600 40 S980 180 1240 -10" strokeOpacity="0.45" vectorEffect="non-scaling-stroke" />
        <path d="M-40 290 C260 170 520 160 730 230 S1050 340 1240 210" strokeOpacity="0.3" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="home" className="section hero" aria-labelledby="home-title">
      <HeroLines />

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">{hero.eyebrow}</p>
          <h1 className="hero__title" id="home-title">
            {hero.name.lead} <span className="hero__title-accent">{hero.name.accent}</span>
          </h1>
          <p className="hero__role">{hero.title}</p>
          {hero.summary && <p className="hero__summary">{hero.summary}</p>}

          <div className="hero__actions">
            <Button href={hero.primaryCta.href} icon={Send} variant="gold" {...linkProps(hero.primaryCta.href)}>
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} icon={ArrowRight} variant="ghost" {...linkProps(hero.secondaryCta.href)}>
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        <div className="hero__visual">
          <HeroLaptop />
          <ul className="hero__cards" aria-label="Services">
            {hero.services.map(({ label, icon }, index) => {
              const Icon = ICONS[icon] ?? BrainCircuit;
              return (
                <li className={`hero-card hero-card--${index + 1}`} key={label}>
                  <span className="hero-card__icon">
                    <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="hero-card__label">{label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {hero.disciplines?.length > 0 && (
        <div className="container hero__disciplines">
          <p className="hero__disciplines-title" id="disciplines-title">
            {hero.disciplinesTitle}
          </p>
          <ul className="discipline-strip" aria-labelledby="disciplines-title">
            {hero.disciplines.map(({ label, icon }) => {
              const Icon = ICONS[icon] ?? BrainCircuit;
              return (
                <li className="discipline-pill" key={label}>
                  <Icon size={14} strokeWidth={1.6} aria-hidden="true" />
                  <span>{label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
