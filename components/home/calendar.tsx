import Image from 'next/image';
import { formatDates, type Day, type getCalendar } from '@/lib/calendar';
import styles from './calendar.module.css';

const WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function DayCell({ day: { date, day, past, today, event } }: { day: Day }) {
  const mark = event && [styles.mark, styles[event.kind], event.first && styles.first, event.last && styles.last].filter(Boolean).join(' ');
  return (
    <li className={past ? styles.past : undefined} aria-current={today ? 'date' : undefined}>
      {event && <span className={mark}>{event.first && <span>{event.title}</span>}</span>}
      <time dateTime={date}>{day}</time>
    </li>
  );
}

/** A printed wall calendar. The only paper surface on the page, so it stands out from the dark. */
export function Calendar({ days, months, upcoming }: ReturnType<typeof getCalendar>) {
  return (
    <section className={styles.calendar} aria-labelledby="calendar">
      <div className={styles.side}>
        <h2 id="calendar">{months.map((month) => <span key={month}>{month} </span>)}</h2>
        <div className={styles.picture}>
          <Image src="/prints/calendar.webp" alt="" fill sizes="(max-width: 899px) 90vw, 25vw" />
        </div>
      </div>
      <div>
        <div className={styles.week} aria-hidden="true">{WEEK.map((name) => <span key={name}>{name}</span>)}</div>
        <ol className={styles.days} aria-label="Days">{days.map((day) => <DayCell key={day.date} day={day} />)}</ol>
        <ul className={styles.list}>
          {upcoming.map((event) => (
            <li key={event.start + event.title}>
              <time dateTime={event.start}>{formatDates(event)}</time>
              {event.title}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
