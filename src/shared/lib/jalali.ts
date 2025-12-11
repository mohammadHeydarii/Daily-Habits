import jalaali from 'jalaali-js';

export function formatJalaliDateTime(iso: string): string {
  if (!iso) return '';

  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) {
    return iso;
  }

  const gy = d.getFullYear();
  const gm = d.getMonth() + 1;
  const gd = d.getDate();

  const { jy, jm, jd } = jalaali.toJalaali(gy, gm, gd);

  const pad = (n: number) => n.toString().padStart(2, '0');

  const datePart = `${jy}/${pad(jm)}/${pad(jd)}`;
  const timePart = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(
    d.getSeconds()
  )}`;

  return `${datePart} ${timePart}`;
}
