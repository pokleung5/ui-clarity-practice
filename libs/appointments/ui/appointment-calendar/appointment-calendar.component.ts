import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import {
  CalendarOptions,
  DatesSetInfo,
  EventClickInfo,
  EventDropInfo,
  EventInput,
  EventResizeDoneInfo,
  FullCalendarComponent,
  FullCalendarModule,
} from '@fullcalendar/angular';
import interactionPlugin from '@fullcalendar/angular/interaction';
import timeGridPlugin from '@fullcalendar/angular/timegrid';
import themePlugin from '@fullcalendar/angular/themes/monarch';
import { I18nService } from '@portal/core';
import { DatePickerComponent } from '@portal/ui-molecules';

import { Appointment } from '../../models/appointment.model';

@Component({
  selector: 'app-appointment-calendar',
  imports: [FullCalendarModule, DatePickerComponent],
  templateUrl: './appointment-calendar.component.html',
  styleUrl: './appointment-calendar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppointmentCalendarComponent {
  private readonly i18n = inject(I18nService);

  private readonly calendar = viewChild(FullCalendarComponent);

  readonly selectedDate = signal(this.toDateInputValue(new Date()));

  readonly datePickerLabel = computed(() => this.i18n.translate('calendar.jumpToDate'));

  readonly appointments = input.required<readonly Appointment[]>();

  readonly startTime = input('07:00');

  readonly endTime = input('21:00');

  readonly appointmentSelected = output<Appointment>();

  readonly appointmentChanged = output<{
    appointment: Appointment;
    patch: Pick<Appointment, 'startsAt' | 'durationMinutes'>;
  }>();

  readonly options = computed<CalendarOptions>(() => ({
    plugins: [timeGridPlugin, interactionPlugin, themePlugin],
    themeSystem: 'monarch',
    initialView: 'timeGridWeek',
    locale: this.i18n.locale(),
    height: 'auto',
    navLinks: false,
    nowIndicator: true,
    eventDisplay: 'block',
    editable: true,
    eventStartEditable: true,
    eventDurationEditable: true,
    allDayMaintainDuration: true,
    slotDuration: '00:15:00',
    slotHeaderInterval: '01:00:00',
    snapDuration: '00:15:00',
    slotMinTime: this.startTime(),
    slotMaxTime: this.endTime(),
    scrollTime: '08:00:00',
    slotHeaderFormat: {
      hour: 'numeric',
      meridiem: 'short',
    },
    headerToolbar: {
      right: 'today prev,next',
    },
    buttonText: {
      today: this.i18n.translate('calendar.today'),
    },
    eventTimeFormat: {
      hour: 'numeric',
      minute: '2-digit',
      meridiem: 'short',
    },
    events: this.events(),
    eventClick: (info) => this.selectEvent(info),
    eventDrop: (info) => this.changeEventTime(info),
    eventResize: (info) => this.changeEventTime(info),
    datesSet: (info) => this.syncSelectedDate(info),
  }));

  private readonly events = computed<EventInput[]>(() =>
    this.appointments().map((appointment) => ({
      id: appointment.id,
      title: appointment.patientName,
      start: appointment.startsAt,
      end: new Date(
        new Date(appointment.startsAt).getTime() + appointment.durationMinutes * 60_000,
      ).toISOString(),
      editable: this.canModify(appointment),
      startEditable: this.canModify(appointment),
      durationEditable: this.canModify(appointment),
      classNames: ['patient-session', `status-${appointment.status.toLowerCase()}`],
      extendedProps: { appointment },
    })),
  );

  private selectEvent(info: EventClickInfo): void {
    const appointment = info.event.extendedProps['appointment'] as Appointment | undefined;
    if (appointment) this.appointmentSelected.emit(appointment);
  }

  private changeEventTime(info: EventDropInfo | EventResizeDoneInfo): void {
    const appointment = info.event.extendedProps['appointment'] as Appointment | undefined;
    const start = info.event.start;
    const end = info.event.end;

    if (!appointment || !start || !end || !this.canModify(appointment)) {
      info.revert();
      return;
    }

    const durationMinutes = Math.round((end.getTime() - start.getTime()) / 60_000);
    if (durationMinutes < 15) {
      info.revert();
      return;
    }

    this.appointmentChanged.emit({
      appointment,
      patch: { startsAt: start.toISOString(), durationMinutes },
    });
  }

  jumpToDate(value: string): void {
    this.selectedDate.set(value);
    this.calendar()?.getApi().gotoDate(`${value}T12:00:00`);
  }

  private syncSelectedDate(info: DatesSetInfo): void {
    this.selectedDate.set(this.toDateInputValue(info.view.calendar.getDate()));
  }

  private toDateInputValue(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private canModify(appointment: Appointment): boolean {
    return (
      new Date(appointment.startsAt).getTime() > Date.now() &&
      appointment.status !== 'Completed' &&
      appointment.status !== 'Cancelled'
    );
  }
}
