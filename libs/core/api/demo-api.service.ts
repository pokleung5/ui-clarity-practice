import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DemoApiService {
  private readonly http = inject(HttpClient);

  get<T>(fixture: string): Promise<T> {
    return firstValueFrom(this.http.get<T>(`/data/${fixture}.json`));
  }
}
