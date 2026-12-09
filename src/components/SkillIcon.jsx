import { BRAND_ICONS } from '../lib/brandIcons.js';
import { SKILL_ICON_COLORS, SKILL_ICONS } from '../lib/skillIcons.js';
import BrandIcon from './BrandIcon.jsx';

// Real brand icon when one exists, otherwise the Lucide line icon, otherwise nothing.
export default function SkillIcon({ name, size = 15 }) {
  const brand = BRAND_ICONS[name];
  if (brand) return <BrandIcon brand={brand} size={size} className="skill-icon" />;

  const Icon = SKILL_ICONS[name];
  if (Icon) {
    const color = SKILL_ICON_COLORS[name];
    return (
      <Icon
        className="skill-icon"
        size={size}
        strokeWidth={1.75}
        style={color ? { color } : undefined}
        aria-hidden="true"
      />
    );
  }

  return null;
}

export function hasSkillIcon(name) {
  return Boolean(BRAND_ICONS[name] || SKILL_ICONS[name]);
}
