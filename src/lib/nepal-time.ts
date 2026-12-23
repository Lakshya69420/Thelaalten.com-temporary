export const NEPAL_TIME_ZONE = "Asia/Kathmandu";

export type NepalDateTime = { hours: string; minutes: string; seconds: string; date: string };

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: NEPAL_TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: NEPAL_TIME_ZONE,
  weekday: "short",
  day: "2-digit",
  month: "short",
  year: "numeric",
});

/** The date and time in Nepal (UTC+5:45) for any instant, whatever the visitor's own time zone. */
export function formatNepalDateTime(instant: Date): NepalDateTime {
  const parts = timeFormat.formatToParts(instant);
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "00";
  return {
    hours: part("hour"),
    minutes: part("minute"),
    seconds: part("second"),
    date: dateFormat.format(instant),
  };
}
