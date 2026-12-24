import { EVENT_NAME, base } from '../utils.js';

export default function Logo({ as: Tag = 'a', className = '' }) {
  return (
    <Tag className={`tedx-logo ${className} js-logo`} href={Tag === 'a' ? base() + 'index.html' : undefined} aria-label={EVENT_NAME}>
      <img className="logo-light" src={`${base()}images/tedx-logo-light.png`} alt={EVENT_NAME} />
      <img className="logo-dark" src={`${base()}images/tedx-logo-dark.png`} alt={EVENT_NAME} />
    </Tag>
  );
}
