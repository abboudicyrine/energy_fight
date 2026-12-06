export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface AuthUserDto {
  authenticated: boolean;
  email: string | null;
  role: string | null;
}

export interface GymSettingsDto {
  clubName: string;
  logoPath: string | null;
  address: string | null;
  phone: string | null;
  whatsapp: string | null;
  contactEmail: string | null;
  instagramUrl: string | null;
  facebookUrl: string | null;
  googleMapsUrl: string | null;
  openingHours: string | null;
  presentationFr: string | null;
  presentationAr: string | null;
  presentationEn: string | null;
  sloganFr: string | null;
  sloganAr: string | null;
  sloganEn: string | null;
  updatedAt?: string;
}

export interface ActivityDto {
  id: number;
  nameFr: string;
  nameAr: string;
  nameEn: string;
  descriptionFr: string;
  descriptionAr: string;
  descriptionEn: string;
  imagePath: string | null;
  active: boolean;
  displayOrder: number;
}

export interface CoachDto {
  id: number;
  fullName: string;
  specialtyFr: string;
  specialtyAr: string;
  specialtyEn: string;
  photoPath: string | null;
  active: boolean;
  displayOrder: number;
}

export type DayOfWeekKey =
  | 'MONDAY'
  | 'TUESDAY'
  | 'WEDNESDAY'
  | 'THURSDAY'
  | 'FRIDAY'
  | 'SATURDAY'
  | 'SUNDAY';

export interface ScheduleDto {
  id: number;
  activityId: number;
  activityNameFr: string;
  activityNameAr: string;
  activityNameEn: string;
  coachId: number | null;
  coachName: string | null;
  dayOfWeek: DayOfWeekKey;
  startTime: string;
  endTime: string;
  active: boolean;
  timezone: string;
}

export interface MembershipPlanDto {
  id: number;
  nameFr: string;
  nameAr: string;
  nameEn: string;
  durationMonths: number;
  price: number;
  currency: string;
  descriptionFr: string;
  descriptionAr: string;
  descriptionEn: string;
  active: boolean;
  displayOrder: number;
}

export type GallerySourceType = 'TEMPORARY' | 'OFFICIAL';

export interface GalleryImageDto {
  id: number;
  imagePath: string;
  category: string;
  altFr: string;
  altAr: string;
  altEn: string;
  sourceType: GallerySourceType;
  active: boolean;
  displayOrder: number;
}

export interface NewsDto {
  id: number;
  titleFr: string;
  titleAr: string;
  titleEn: string;
  contentFr: string;
  contentAr: string;
  contentEn: string;
  imagePath: string | null;
  published: boolean;
  publishedAt: string | null;
}

export type ContactStatus = 'NEW' | 'READ' | 'ARCHIVED';
export type RegistrationStatus = 'NEW' | 'CONTACTED' | 'ACCEPTED' | 'REJECTED';

export interface ContactMessageDto {
  id: number;
  fullName: string;
  phone: string;
  email: string | null;
  message: string;
  status: ContactStatus;
  createdAt: string;
}

export interface RegistrationDto {
  id: number;
  fullName: string;
  phone: string;
  email: string | null;
  activityId: number | null;
  activityNameFr: string | null;
  membershipPlanId: number | null;
  membershipPlanNameFr: string | null;
  message: string | null;
  status: RegistrationStatus;
  createdAt: string;
}

export interface DashboardDto {
  activeActivities: number;
  activeCoaches: number;
  newRegistrations: number;
  newMessages: number;
  publishedPhotos: number;
  recentRegistrations: RegistrationDto[];
  recentMessages: ContactMessageDto[];
}

export interface MediaUploadDto {
  path: string;
  contentType: string;
  sizeBytes: number;
  width: number;
  height: number;
}

export interface PublicContactPayload {
  fullName: string;
  phone: string;
  email?: string | null;
  message: string;
  consent: boolean;
  lang: string;
  website: string;
}

export interface PublicRegistrationPayload {
  fullName: string;
  phone: string;
  email?: string | null;
  activityId?: number | null;
  membershipPlanId?: number | null;
  message?: string | null;
  consent: boolean;
  lang: string;
  website: string;
}

export interface SubmissionResultDto {
  id: number;
  status: string;
  emailNotificationSent: boolean;
  createdAt: string;
}
