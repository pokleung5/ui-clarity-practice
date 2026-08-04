import { Injectable, signal } from '@angular/core';

export interface CalendarHours {
  startTime: string;
  endTime: string;
}

const STORAGE_KEY = 'clarity.calendar.hours';
const DEFAULT_HOURS: CalendarHours = { startTime: '07:00', endTime: '21:00' };

@Injectable({ providedIn: 'root' })
export class CalendarPreferencesService {
  readonly hours = signal(this.load());

  update(hours: CalendarHours): void {
    this.hours.set(hours);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(hours));
  }

  private load(): CalendarHours {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return DEFAULT_HOURS;
      const hours = JSON.parse(stored) as Partial<CalendarHours>;
      if (
        typeof hours.startTime !== 'string' ||
        typeof hours.endTime !== 'string' ||
        hours.startTime >= hours.endTime
      ) {
        return DEFAULT_HOURS;
      }
      return { startTime: hours.startTime, endTime: hours.endTime };
    } catch {
      return DEFAULT_HOURS;
    }
  }
}
