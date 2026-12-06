import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import {
  ActivityDto,
  CoachDto,
  ContactMessageDto,
  ContactStatus,
  DashboardDto,
  GalleryImageDto,
  GymSettingsDto,
  MediaUploadDto,
  MembershipPlanDto,
  NewsDto,
  PageResponse,
  RegistrationDto,
  RegistrationStatus,
  ScheduleDto,
} from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class AdminApiService {
  private readonly http = inject(HttpClient);
  private readonly opts = { withCredentials: true } as const;

  getDashboard(): Observable<DashboardDto> {
    return this.http.get<DashboardDto>('/api/admin/dashboard', this.opts);
  }

  // Activities
  getActivities(): Observable<ActivityDto[]> {
    return this.http.get<ActivityDto[]>('/api/admin/activities', this.opts);
  }
  createActivity(body: Omit<ActivityDto, 'id'>): Observable<ActivityDto> {
    return this.http.post<ActivityDto>('/api/admin/activities', body, this.opts);
  }
  updateActivity(id: number, body: Omit<ActivityDto, 'id'>): Observable<ActivityDto> {
    return this.http.put<ActivityDto>(`/api/admin/activities/${id}`, body, this.opts);
  }
  deleteActivity(id: number): Observable<void> {
    return this.http.delete<void>(`/api/admin/activities/${id}`, this.opts);
  }

  // Coaches
  getCoaches(): Observable<CoachDto[]> {
    return this.http.get<CoachDto[]>('/api/admin/coaches', this.opts);
  }
  createCoach(body: Omit<CoachDto, 'id'>): Observable<CoachDto> {
    return this.http.post<CoachDto>('/api/admin/coaches', body, this.opts);
  }
  updateCoach(id: number, body: Omit<CoachDto, 'id'>): Observable<CoachDto> {
    return this.http.put<CoachDto>(`/api/admin/coaches/${id}`, body, this.opts);
  }
  deleteCoach(id: number): Observable<void> {
    return this.http.delete<void>(`/api/admin/coaches/${id}`, this.opts);
  }

  // Schedule
  getSchedule(): Observable<ScheduleDto[]> {
    return this.http.get<ScheduleDto[]>('/api/admin/schedule', this.opts);
  }
  createSchedule(body: {
    activityId: number;
    coachId: number | null;
    dayOfWeek: string;
    startTime: string;
    endTime: string;
    active: boolean;
  }): Observable<ScheduleDto> {
    return this.http.post<ScheduleDto>('/api/admin/schedule', body, this.opts);
  }
  updateSchedule(
    id: number,
    body: {
      activityId: number;
      coachId: number | null;
      dayOfWeek: string;
      startTime: string;
      endTime: string;
      active: boolean;
    },
  ): Observable<ScheduleDto> {
    return this.http.put<ScheduleDto>(`/api/admin/schedule/${id}`, body, this.opts);
  }
  deleteSchedule(id: number): Observable<void> {
    return this.http.delete<void>(`/api/admin/schedule/${id}`, this.opts);
  }

  // Memberships
  getMemberships(): Observable<MembershipPlanDto[]> {
    return this.http.get<MembershipPlanDto[]>('/api/admin/memberships', this.opts);
  }
  createMembership(body: Omit<MembershipPlanDto, 'id' | 'currency'>): Observable<MembershipPlanDto> {
    return this.http.post<MembershipPlanDto>('/api/admin/memberships', body, this.opts);
  }
  updateMembership(id: number, body: Omit<MembershipPlanDto, 'id' | 'currency'>): Observable<MembershipPlanDto> {
    return this.http.put<MembershipPlanDto>(`/api/admin/memberships/${id}`, body, this.opts);
  }
  deleteMembership(id: number): Observable<void> {
    return this.http.delete<void>(`/api/admin/memberships/${id}`, this.opts);
  }

  // Gallery & Media
  getGallery(): Observable<GalleryImageDto[]> {
    return this.http.get<GalleryImageDto[]>('/api/admin/gallery', this.opts);
  }
  createGalleryImage(body: Omit<GalleryImageDto, 'id'>): Observable<GalleryImageDto> {
    return this.http.post<GalleryImageDto>('/api/admin/gallery', body, this.opts);
  }
  updateGalleryImage(id: number, body: Omit<GalleryImageDto, 'id'>): Observable<GalleryImageDto> {
    return this.http.put<GalleryImageDto>(`/api/admin/gallery/${id}`, body, this.opts);
  }
  deleteGalleryImage(id: number): Observable<void> {
    return this.http.delete<void>(`/api/admin/gallery/${id}`, this.opts);
  }
  uploadMedia(file: File, folder = 'gallery'): Observable<MediaUploadDto> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<MediaUploadDto>(`/api/admin/media?folder=${encodeURIComponent(folder)}`, formData, this.opts);
  }

  // News
  getNews(page = 0, size = 20): Observable<PageResponse<NewsDto>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PageResponse<NewsDto>>('/api/admin/news', { ...this.opts, params });
  }
  createNews(body: Omit<NewsDto, 'id' | 'publishedAt'>): Observable<NewsDto> {
    return this.http.post<NewsDto>('/api/admin/news', body, this.opts);
  }
  updateNews(id: number, body: Omit<NewsDto, 'id' | 'publishedAt'>): Observable<NewsDto> {
    return this.http.put<NewsDto>(`/api/admin/news/${id}`, body, this.opts);
  }
  deleteNews(id: number): Observable<void> {
    return this.http.delete<void>(`/api/admin/news/${id}`, this.opts);
  }

  // Messages
  getMessages(status?: ContactStatus | '', page = 0, size = 20): Observable<PageResponse<ContactMessageDto>> {
    let params = new HttpParams().set('page', page).set('size', size);
    if (status) params = params.set('status', status);
    return this.http.get<PageResponse<ContactMessageDto>>('/api/admin/messages', { ...this.opts, params });
  }
  updateMessageStatus(id: number, status: ContactStatus): Observable<ContactMessageDto> {
    return this.http.patch<ContactMessageDto>(`/api/admin/messages/${id}/status`, { status }, this.opts);
  }
  deleteMessage(id: number): Observable<void> {
    return this.http.delete<void>(`/api/admin/messages/${id}`, this.opts);
  }

  // Registrations
  getRegistrations(status?: RegistrationStatus | '', page = 0, size = 20): Observable<PageResponse<RegistrationDto>> {
    let params = new HttpParams().set('page', page).set('size', size);
    if (status) params = params.set('status', status);
    return this.http.get<PageResponse<RegistrationDto>>('/api/admin/registrations', { ...this.opts, params });
  }
  updateRegistrationStatus(id: number, status: RegistrationStatus): Observable<RegistrationDto> {
    return this.http.patch<RegistrationDto>(`/api/admin/registrations/${id}/status`, { status }, this.opts);
  }
  deleteRegistration(id: number): Observable<void> {
    return this.http.delete<void>(`/api/admin/registrations/${id}`, this.opts);
  }

  // Settings
  getSettings(): Observable<GymSettingsDto> {
    return this.http.get<GymSettingsDto>('/api/admin/settings', this.opts);
  }
  updateSettings(body: Omit<GymSettingsDto, 'updatedAt'>): Observable<GymSettingsDto> {
    return this.http.put<GymSettingsDto>('/api/admin/settings', body, this.opts);
  }
}
