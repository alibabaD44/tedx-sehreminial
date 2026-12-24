import { EVENTS, EVENT_LOCATION } from './data/events.js';

const [first, ...rest] = EVENT_LOCATION.split(" ");
export const EVENT_NAME = "TEDx" + first + (rest.length ? " " + rest.join(" ") : "");

// Alt klasördeki konuşmacı sayfaları için göreli yol öneki
export const base = () => document.getElementById('root').dataset.page === 'speaker' ? '../' : '';

export const isUp = e => new Date(e.date) > new Date();
export const speakerCount = new Set(EVENTS.map(e => e.speaker)).size;
export const upcomingCount = () => EVENTS.filter(isUp).length;
