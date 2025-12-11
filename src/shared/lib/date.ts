import type { ISODate } from '../types/habit';
import { toJalaali } from 'jalaali-js';

export type JalaliDate = string;

const pad2 = (n: number): string => n.toString().padStart(2, '0');

export function todayISO(): ISODate {
  return new Date().toISOString().slice(0, 10);
}

export function previousDay(date: ISODate): ISODate {
  const d = new Date(date);
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function compareISODate(a: ISODate, b: ISODate): number {
  return a.localeCompare(b);
}

export function isoToJalali(date: ISODate): JalaliDate {
  const [gy, gm, gd] = date.split('-').map(Number);
  const { jy, jm, jd } = toJalaali(gy, gm, gd);
  return `${jy}-${pad2(jm)}-${pad2(jd)}`;
}

export function isoToJalaliLabel(date: ISODate): string {
  const [jy, jm, jd] = isoToJalali(date).split('-');
  return `${jy}/${jm}/${jd}`;
}

export function lastNDaysISO(n: number, from?: ISODate): ISODate[] {
  let current = from ?? todayISO();
  const result: ISODate[] = [];

  for (let i = 0; i < n; i += 1) {
    result.unshift(current);
    current = previousDay(current);
  }

  return result;
}

export function nowISODateTime(): string {
  return new Date().toISOString();
}
