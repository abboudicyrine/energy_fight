import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { MEDIA_ASSETS } from './config/media.config';
import { I18nService } from './core/services/i18n.service';
import { PublicApiService } from './core/services/public-api.service';
import { CoachesSectionComponent } from './features/coaches/coaches-section.component';
import { ContactSectionComponent } from './features/contact/contact-section.component';
import { PricingSectionComponent } from './features/pricing/pricing-section.component';
import { ScheduleSectionComponent } from './features/schedule/schedule-section.component';
import { TestimonialsSectionComponent } from './features/testimonials/testimonials-section.component';
import { PublicLayoutComponent } from './layout/public-layout.component';
import { RegistrationPage } from './pages/registration/registration.page';

describe('ENERGY FIGHT Full Stack Angular Application', () => {
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [PublicLayoutComponent],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should render the public layout shell and trigger live public API bootstrap', () => {
    const fixture = TestBed.createComponent(PublicLayoutComponent);
    fixture.detectChanges();

    httpMock.expectOne('/api/public/settings').flush({
      clubName: 'ENERGY FIGHT',
      logoPath: null,
      address: 'El Mourouj 6, Ben Arous, Tunisie',
      phone: null,
      whatsapp: null,
      contactEmail: null,
      instagramUrl: 'https://www.instagram.com/energyfight6/',
      facebookUrl: null,
      googleMapsUrl: null,
      openingHours: null,
      presentationFr: null,
      presentationAr: null,
      presentationEn: null,
      sloganFr: null,
      sloganAr: null,
      sloganEn: null,
    });
    httpMock.expectOne('/api/public/activities').flush([]);
    httpMock.expectOne('/api/public/coaches').flush([]);
    httpMock.expectOne('/api/public/schedule').flush([]);
    httpMock.expectOne('/api/public/memberships').flush([]);
    httpMock.expectOne('/api/public/gallery').flush([]);
    httpMock.expectOne('/api/public/news?page=0&size=6').flush({
      content: [],
      page: 0,
      size: 6,
      totalElements: 0,
      totalPages: 0,
    });

    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('ef-header')).toBeTruthy();
    expect(compiled.querySelector('main#main-content')).toBeTruthy();
    expect(compiled.querySelector('ef-footer')).toBeTruthy();
    expect(compiled.textContent).toContain('ENERGY');
  });

  it('should switch languages cleanly between FR, AR (RTL), and EN', () => {
    const i18n = TestBed.inject(I18nService);
    expect(i18n.lang()).toBe('fr');

    i18n.setLanguage('ar');
    TestBed.flushEffects();
    expect(i18n.isRtl()).toBe(true);
    expect(document.documentElement.getAttribute('dir')).toBe('rtl');
    expect(document.documentElement.getAttribute('lang')).toBe('ar');

    i18n.setLanguage('en');
    TestBed.flushEffects();
    expect(i18n.isRtl()).toBe(false);
    expect(document.documentElement.getAttribute('dir')).toBe('ltr');
  });

  it('should hide coaches and testimonials when API returns empty arrays', () => {
    const api = TestBed.inject(PublicApiService);
    api.loaded.set(true);

    const coachesFixture = TestBed.createComponent(CoachesSectionComponent);
    coachesFixture.detectChanges();
    expect((coachesFixture.nativeElement as HTMLElement).querySelector('section')).toBeNull();

    const reviewsFixture = TestBed.createComponent(TestimonialsSectionComponent);
    reviewsFixture.detectChanges();
    expect((reviewsFixture.nativeElement as HTMLElement).querySelector('section')).toBeNull();
  });

  it('should render honest empty states for schedule and pricing when backend has none', () => {
    const api = TestBed.inject(PublicApiService);
    api.loaded.set(true);

    const scheduleFixture = TestBed.createComponent(ScheduleSectionComponent);
    scheduleFixture.detectChanges();
    expect((scheduleFixture.nativeElement as HTMLElement).textContent).toContain(
      'Planning bientôt disponible',
    );

    const pricingFixture = TestBed.createComponent(PricingSectionComponent);
    pricingFixture.detectChanges();
    expect((pricingFixture.nativeElement as HTMLElement).textContent).toContain(
      'Contactez-nous pour connaître nos tarifs',
    );
  });

  it('should validate and submit contact form to POST /api/public/contact', () => {
    const fixture = TestBed.createComponent(ContactSectionComponent);
    fixture.detectChanges();
    const comp = fixture.componentInstance;

    comp.onSubmit();
    expect(comp.form.invalid).toBe(true);

    comp.form.setValue({
      fullName: 'Amine Tounsi',
      phone: '+216 20 000 000',
      email: 'amine@example.test',
      message: 'Bonjour, je souhaite connaître les créneaux disponibles.',
      consent: true,
      website: '',
    });
    comp.onSubmit();

    const req = httpMock.expectOne('/api/public/contact');
    expect(req.request.method).toBe('POST');
    req.flush({ id: 42, status: 'NEW', emailNotificationSent: false, createdAt: '2026-12-02T12:00:00Z' });
    expect(comp.sentId()).toBe(42);
  });

  it('should validate and submit pre-registration form to POST /api/public/registrations', () => {
    const api = TestBed.inject(PublicApiService);
    api.loaded.set(true);

    const fixture = TestBed.createComponent(RegistrationPage);
    fixture.detectChanges();
    const comp = fixture.componentInstance;

    comp.onSubmit();
    expect(comp.form.invalid).toBe(true);

    comp.form.setValue({
      fullName: 'Youssef Ben Ali',
      phone: '+216 55 123 456',
      email: '',
      activityId: '',
      membershipPlanId: '',
      message: 'Je souhaite démarrer cette semaine.',
      consent: true,
      website: '',
    });
    comp.onSubmit();

    const req = httpMock.expectOne('/api/public/registrations');
    expect(req.request.method).toBe('POST');
    req.flush({ id: 7, status: 'NEW', emailNotificationSent: false, createdAt: '2026-12-02T12:00:00Z' });
    expect(comp.confirmationId()).toBe(7);
  });

  it('should keep 30 verified local WebP assets registered', () => {
    expect(MEDIA_ASSETS.length).toBe(30);
  });
});
