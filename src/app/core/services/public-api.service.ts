import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, catchError, forkJoin, of, tap } from 'rxjs';
import {
  ActivityDto,
  CoachDto,
  GalleryImageDto,
  GymSettingsDto,
  MembershipPlanDto,
  NewsDto,
  PageResponse,
  PublicContactPayload,
  PublicRegistrationPayload,
  ScheduleDto,
  SubmissionResultDto,
} from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class PublicApiService {
  private readonly http = inject(HttpClient);

  readonly loading = signal(false);
  readonly loaded = signal(false);
  readonly error = signal<string | null>(null);

  readonly settings = signal<GymSettingsDto | null>(null);
  readonly activities = signal<ActivityDto[]>([]);
  readonly coaches = signal<CoachDto[]>([]);
  readonly schedule = signal<ScheduleDto[]>([]);
  readonly memberships = signal<MembershipPlanDto[]>([]);
  readonly gallery = signal<GalleryImageDto[]>([]);
  readonly news = signal<NewsDto[]>([]);

  ensureLoaded(): void {
    if (this.loaded() || this.loading()) return;
    this.reloadAll();
  }

  reloadAll(): void {
    this.loading.set(true);
    this.error.set(null);

    forkJoin({
      settings: this.http.get<GymSettingsDto>('/api/public/settings'),
      activities: this.http.get<ActivityDto[]>('/api/public/activities'),
      coaches: this.http.get<CoachDto[]>('/api/public/coaches'),
      schedule: this.http.get<ScheduleDto[]>('/api/public/schedule'),
      memberships: this.http.get<MembershipPlanDto[]>('/api/public/memberships'),
      gallery: this.http.get<GalleryImageDto[]>('/api/public/gallery'),
      news: this.http.get<PageResponse<NewsDto>>('/api/public/news?page=0&size=6'),
    })
      .pipe(
        tap((res) => {
          this.settings.set(res.settings);
          this.activities.set(res.activities);
          this.coaches.set(res.coaches);
          this.schedule.set(res.schedule);
          this.memberships.set(res.memberships);
          this.gallery.set(res.gallery);
          this.news.set(res.news.content);
          this.loaded.set(true);
          this.loading.set(false);
        }),
        catchError(() => {
          this.error.set('backend_unavailable');
          this.loading.set(false);
          return of(null);
        }),
      )
      .subscribe();
  }

  submitContact(payload: PublicContactPayload): Observable<SubmissionResultDto> {
    return this.http.post<SubmissionResultDto>('/api/public/contact', payload);
  }

  submitRegistration(payload: PublicRegistrationPayload): Observable<SubmissionResultDto> {
    return this.http.post<SubmissionResultDto>('/api/public/registrations', payload);
  }
}
