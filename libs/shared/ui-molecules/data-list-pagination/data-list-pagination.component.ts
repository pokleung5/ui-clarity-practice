import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ZardPaginationComponent,
  ZardSelectComponent,
  ZardSelectItemComponent,
} from '@portal/ui-atoms';
import { TranslatePipe } from '@portal/core';

@Component({
  selector: 'app-data-list-pagination',
  imports: [
    FormsModule,
    ZardPaginationComponent,
    ZardSelectComponent,
    ZardSelectItemComponent,
    TranslatePipe,
  ],
  templateUrl: './data-list-pagination.component.html',
  styleUrl: './data-list-pagination.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataListPaginationComponent {
  readonly page = input(1);

  readonly pageSize = input(10);

  readonly pageSizeOptions = input<readonly number[]>([10, 25, 50]);

  readonly totalItems = input.required<number>();

  readonly itemLabel = input.required<string>();

  readonly ariaLabel = input.required<string>();

  readonly pageChange = output<number>();

  readonly pageSizeChange = output<number>();

  readonly totalPages = computed(() => Math.max(1, Math.ceil(this.totalItems() / this.pageSize())));

  readonly firstItem = computed(() =>
    this.totalItems() ? (this.page() - 1) * this.pageSize() + 1 : 0,
  );

  readonly lastItem = computed(() => Math.min(this.page() * this.pageSize(), this.totalItems()));

  changePageSize(value: string): void {
    this.pageSizeChange.emit(Number(value));
  }
}
