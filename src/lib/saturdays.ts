export type Day = { value: string; day: string; month: string; long: string };

const pad = (n: number) => String(n).padStart(2, "0");
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** The next Saturdays with a 10:00 cupping. Today only counts before 9:00, one hour before the start. */
export function nextSaturdays(now: Date, count: number): Day[] {
  const day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  day.setDate(day.getDate() + ((6 - day.getDay() + 7) % 7));
  if (now.getDay() === 6 && now.getHours() >= 9) day.setDate(day.getDate() + 7);
  return Array.from({ length: count }, () => {
    const month = months[day.getMonth()];
    const entry = { value: `${day.getFullYear()}-${pad(day.getMonth() + 1)}-${pad(day.getDate())}`, day: String(day.getDate()), month: month.slice(0, 3), long: `Saturday ${day.getDate()} ${month} ${day.getFullYear()}` };
    day.setDate(day.getDate() + 7);
    return entry;
  });
}
