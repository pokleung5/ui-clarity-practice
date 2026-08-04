import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ZardButtonComponent,
  ZardInputComponent,
  ZardSelectComponent,
  ZardSelectItemComponent,
} from '@portal/ui-atoms';
import { TranslatePipe } from '@portal/core';

export interface ListFilterOption {
  label: string;
  value: string;
}

export interface ListFilterDefinition {
  key: string;
  label: string;
  allLabel: string;
  options: readonly ListFilterOption[];
}

export interface ListFilterChange {
  key: string;
  value: string;
}

@Component({
  selector: 'app-data-list-filters',
  imports: [
    FormsModule,
    ZardButtonComponent,
    ZardInputComponent,
    ZardSelectComponent,
    ZardSelectItemComponent,
    TranslatePipe,
  ],
  templateUrl: './data-list-filters.component.html',
  styleUrl: './data-list-filters.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataListFiltersComponent {
  readonly query = input('');

  readonly queryPlaceholder = input.required<string>();

  readonly queryLabel = input.required<string>();

  readonly filters = input<readonly ListFilterDefinition[]>([]);

  readonly values = input<Readonly<Record<string, string>>>({});

  readonly visibleCount = input.required<number>();

  readonly totalCount = input.required<number>();

  readonly itemLabel = input.required<string>();

  readonly queryChange = output<string>();

  readonly filterChange = output<ListFilterChange>();

  readonly resetRequested = output<void>();

  readonly hasFilters = computed(
    () =>
      Boolean(this.query().trim()) ||
      this.filters().some((filter) => Boolean(this.values()[filter.key])),
  );

  valueFor(key: string): string {
    return this.values()[key] ?? '';
  }
}
