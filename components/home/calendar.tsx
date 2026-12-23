import { formatDates, getCalendar, type Day } from '@/lib/calendar';
import styles from './home.module.css';

const WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const ARCS = 'M50 0A50 50 0 0 1 0 50M100 50A50 50 0 0 0 50 100';
const PATH = 'M50 0H100V50A50 50 0 0 0 50 100H0V50A50 50 0 0 0 50 0Z';

function DayCell({ day }: { day: Day }) {
  const state = [styles.day, day.event && styles.event, day.past && styles.past].filter(Boolean).join(' ');
  return (
    <li className={state} aria-current={day.today ? 'date' : undefined}>
      <svg viewBox="0 0 100 100" aria-hidden="true" className={day.flip ? styles.flip : undefined}>
        {day.today && <path className={styles.today} d={PATH} />}
        <path className={styles.arcs} d={ARCS} />
      </svg>
      <time dateTime={day.date}>{day.day}</time>
    </li>
  );
}

/** The background pattern, enlarged until each square can hold a day. */
export function Calendar() {
  const { days, months, upcoming } = getCalendar(new Date());
  return (
    <section className={styles.calendar} aria-labelledby="calendar">
      <div className={styles.agenda}>
        <h2 id="calendar">{months.join(' and ')}</h2>
        <ul>
          {upcoming.map((event) => (
            <li key={event.start + event.title}>
              <time dateTime={event.start}>{formatDates(event)}</time>
              {event.title}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <div className={styles.week} aria-hidden="true">
          {WEEK.map((name) => <span key={name}>{name}</span>)}
        </div>
        <ol className={styles.days} aria-label="Days">
          {days.map((day) => <DayCell key={day.date} day={day} />)}
        </ol>
      </div>
    </section>
  );
}
