'use client';

import { useEffect, useState } from 'react';
import styles from './panels.module.css';

const CITIES = [
  { name: 'New York', zone: 'America/New_York' },
  { name: 'London', zone: 'Europe/London' },
  { name: 'Tokyo', zone: 'Asia/Tokyo' },
];

function read(now: Date, zone: string) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: zone, hour: 'numeric', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  }).formatToParts(now);
  const [h, m, s] = ['hour', 'minute', 'second'].map((type) => Number(parts.find((p) => p.type === type)?.value));
  const label = new Intl.DateTimeFormat('en-US', { timeZone: zone, hour: 'numeric', minute: '2-digit' }).format(now);
  return { h, m, s, label };
}

/** Three wall clocks, as in an old newsroom. The hands appear once the browser knows the time. */
export function Clocks() {
  const [now, setNow] = useState<Date>();
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <ul className={styles.clocks}>
      {CITIES.map(({ name, zone }) => {
        const time = now && read(now, zone);
        return (
          <li key={name}>
            <svg viewBox="-50 -50 100 100" aria-hidden="true">
              <circle className={styles.face} r="48" />
              {Array.from({ length: 12 }, (_, i) => (
                <path key={i} className={styles.tick} d={i % 3 ? 'M0 -43V-39' : 'M0 -43V-34'} transform={`rotate(${i * 30})`} />
              ))}
              {time && (
                <>
                  <path className={styles.hour} d="M0 6V-22" transform={`rotate(${(time.h % 12) * 30 + time.m / 2})`} />
                  <path className={styles.minute} d="M0 8V-34" transform={`rotate(${time.m * 6})`} />
                  <path className={styles.second} d="M0 12V-36" transform={`rotate(${time.s * 6})`} />
                  <circle className={styles.pin} r="3" />
                </>
              )}
            </svg>
            <div>
              <h3>{name}</h3>
              <p suppressHydrationWarning>{time?.label ?? ' '}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
