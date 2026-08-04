import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ZardButtonComponent } from '@portal/ui-atoms';
import { ZardCardComponent } from '@portal/ui-atoms';
import { ZardInputComponent } from '@portal/ui-atoms';
import { ZardTextareaComponent } from '@portal/ui-atoms';
import { ZardSwitchComponent } from '@portal/ui-atoms';
import { LoadingStateComponent } from '@portal/ui-molecules';
import { PageHeaderComponent } from '@portal/ui-molecules';
import { TranslatePipe } from '@portal/core';

import { ProfileStore } from '../../data-access/profile.store';

@Component({
  selector: 'app-profile-page',
  imports: [
    ReactiveFormsModule,
    ZardButtonComponent,
    ZardCardComponent,
    ZardInputComponent,
    ZardTextareaComponent,
    ZardSwitchComponent,
    LoadingStateComponent,
    PageHeaderComponent,
    TranslatePipe,
  ],
  templateUrl: './profile.page.html',
  styleUrl: './profile.page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilePage {
  private initialized = false;

  readonly store = inject(ProfileStore);

  private readonly snack = inject(MatSnackBar);

  readonly form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    credentials: new FormControl('', { nonNullable: true }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.email] }),
    phone: new FormControl('', { nonNullable: true }),
    bio: new FormControl('', { nonNullable: true }),
    specialties: new FormControl('', { nonNullable: true }),
    sessionLength: new FormControl(50, { nonNullable: true }),
    virtualCare: new FormControl(true, { nonNullable: true }),
    officeLocation: new FormControl('', { nonNullable: true }),
  });

  constructor() {
    effect(() => {
      const p = this.store.profile();
      if (p && !this.initialized) {
        this.form.setValue({ ...p, specialties: p.specialties.join(', ') });
        this.initialized = true;
      }
    });
  }

  save(): void {
    const current = this.store.profile();
    if (!current || this.form.invalid) return;
    const v = this.form.getRawValue();
    this.store.update({
      ...current,
      ...v,
      specialties: v.specialties
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    });
    this.snack.open('Profile saved', 'Dismiss', { duration: 2200 });
  }
}
