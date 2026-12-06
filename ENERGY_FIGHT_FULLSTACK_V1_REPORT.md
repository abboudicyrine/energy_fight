# ENERGY FIGHT V1 — Rapport Final Full Stack

**Workspace** : `C:\Cyrine_Project\energy_fight`
**Club** : ENERGY FIGHT — El Mourouj 6, Ben Arous, Tunisie
**Instagram officiel** : https://www.instagram.com/energyfight6/
**Date** : 2026-12-02

---

## 1. Architecture finale

Architecture **monolithique modulaire simple** sans sur-ingénierie (aucun microservice, Redis, Kafka ou RabbitMQ) :

```text
C:\Cyrine_Project\energy_fight\
├── src/                                  # Frontend Angular 21 (app unique)
│   └── app/
│       ├── core/                         # ApiModels, PublicApiService, AdminApiService, AuthService, AdminAuthGuard, I18nService, SeoService, ToastService
│       ├── layout/                       # PublicLayoutComponent, Header, Footer, FloatingActions
│       ├── features/                     # Sections publiques connectées aux API (Hero, About, Activities, Equipment, Programs, WhyUs, Schedule, Coaches, Pricing, Gallery, News, Testimonials, FAQ, Contact)
│       ├── pages/                        # Pages publiques dont /rejoindre (Préinscription)
│       └── admin/                        # Espace administration lazy-loaded sous /admin (layout indépendant)
│           ├── layout/                   # AdminLayoutComponent (sidebar rétractable, breadcrumb, user, déconnexion, toasts)
│           └── pages/                    # Login, Dashboard, Activities, Coaches, Schedule, Memberships, Gallery, News, Messages, Registrations, Settings
├── backend/                              # Backend Java 21 / Spring Boot 4.0.5 (Maven Wrapper)
│   └── src/main/
│       ├── java/tn/energyfight/          # Packages par domaine : auth, activity, coach, schedule, membership, gallery, news, contact, registration, settings, dashboard, mail, common, config, security
│       └── resources/
│           ├── application.yml           # Configuration commune
│           ├── application-dev.yml       # Profil développement (Swagger actif, cookie dev)
│           ├── application-prod.yml      # Profil production (Secure cookie, Swagger désactivé)
│           ├── application-h2.yml        # Profil local optionnel H2 mode PostgreSQL (sans Docker)
│           └── db/migration/V1__init_schema.sql
├── photos/                               # 30 photos temporaires optimisées WebP conservées intactes
├── public/assets/                        # Traductions JSON (fr/ar/en) et visuels WebP optimisés
├── docs/screenshots/                     # Captures d'écran desktop, tablette, mobile, préinscription et admin
├── proxy.conf.json                       # Proxy Angular dev (/api & /uploads -> :8080)
├── docker-compose.yml                    # PostgreSQL 16 + Mailpit (facultatif)
├── .env.example                          # Modèle de variables d'environnement (sans secrets)
├── start-dev.ps1 / stop-dev.ps1          # Scripts PowerShell de démarrage/arrêt sûrs
└── README.md
```

---

## 2. Modèle de données & Tables SQL (`V1__init_schema.sql`)

Migration versionnée Flyway (`backend/src/main/resources/db/migration/V1__init_schema.sql`), timestamps UTC, prix en `NUMERIC(10, 2)` (`BigDecimal` TND), index sur toutes les clés étrangères, statuts et tris :

| Table | Colonnes principales & Contraintes |
| :--- | :--- |
| `admin_user` | `id`, `email` (UNIQUE), `password_hash` (BCrypt), `active`, `created_at` |
| `activity` | `id`, `name_fr/ar/en`, `description_fr/ar/en`, `image_path`, `active`, `display_order` |
| `coach` | `id`, `full_name`, `specialty_fr/ar/en`, `photo_path`, `active`, `display_order` |
| `class_schedule` | `id`, `activity_id` (FK), `coach_id` (FK nullable), `day_of_week`, `start_time`, `end_time` (`CHECK end_time > start_time`), `active` — fuseau `Africa/Tunis` |
| `membership_plan` | `id`, `name_fr/ar/en`, `duration_months`, `price` (`NUMERIC(10,2)` TND), `description_fr/ar/en`, `active`, `display_order` |
| `gallery_image` | `id`, `image_path`, `category`, `alt_fr/ar/en`, `source_type` (`TEMPORARY` / `OFFICIAL`), `active`, `display_order` |
| `news` | `id`, `title_fr/ar/en`, `content_fr/ar/en`, `image_path`, `published`, `published_at` |
| `contact_message` | `id`, `full_name`, `phone`, `email`, `message`, `status` (`NEW`/`READ`/`ARCHIVED`), `created_at` |
| `registration_request` | `id`, `full_name`, `phone`, `email`, `activity_id` (FK), `membership_plan_id` (FK), `message`, `status` (`NEW`/`CONTACTED`/`ACCEPTED`/`REJECTED`), `created_at` |
| `gym_settings` | Singleton `id = 1` : `club_name`, `logo_path`, `address`, `phone`, `whatsapp`, `contact_email`, `instagram_url`, `facebook_url`, `google_maps_url`, `opening_hours`, `presentation_fr/ar/en`, `slogan_fr/ar/en`, `updated_at` |

---

## 3. Liste des API REST

### Authentification (`/api/auth`)
- `GET /api/auth/csrf` — Initialise le cookie `XSRF-TOKEN` pour le SPA Angular.
- `GET /api/auth/me` — Retourne l'état de la session administrateur courante.
- `POST /api/auth/login` — Authentification session HttpOnly (rate-limit 5 essais / 10 min).
- `POST /api/auth/logout` — Invalidation de la session côté serveur.

### API Publiques (`/api/public`) — Uniquement contenus actifs / publiés
- `GET /api/public/settings`
- `GET /api/public/activities`
- `GET /api/public/coaches`
- `GET /api/public/schedule`
- `GET /api/public/memberships`
- `GET /api/public/gallery` (`?category=...`)
- `GET /api/public/news` (paginé) & `GET /api/public/news/{id}`
- `POST /api/public/contact` (validation + consentement + honeypot + rate-limit)
- `POST /api/public/registrations` (validation + consentement + honeypot + rate-limit)

### API Administration (`/api/admin`) — Protégées `ROLE_ADMIN` + CSRF
- `GET /api/admin/dashboard`
- `GET/POST /api/admin/activities`, `PUT/DELETE /api/admin/activities/{id}`
- `GET/POST /api/admin/coaches`, `PUT/DELETE /api/admin/coaches/{id}`
- `GET/POST /api/admin/schedule`, `PUT/DELETE /api/admin/schedule/{id}`
- `GET/POST /api/admin/memberships`, `PUT/DELETE /api/admin/memberships/{id}`
- `GET/POST /api/admin/gallery`, `PUT/DELETE /api/admin/gallery/{id}`
- `POST /api/admin/media` (upload multipart sécurisé JPEG/PNG/WebP <= 5 Mo) & `DELETE /api/admin/media`
- `GET/POST /api/admin/news` (paginé), `PUT/DELETE /api/admin/news/{id}`
- `GET /api/admin/messages` (paginé + filtre statut), `PATCH /api/admin/messages/{id}/status`, `DELETE /api/admin/messages/{id}`
- `GET /api/admin/registrations` (paginé + filtre statut), `PATCH /api/admin/registrations/{id}/status`, `DELETE /api/admin/registrations/{id}`
- `GET/PUT /api/admin/settings`

Gestion centralisée des erreurs via `GlobalExceptionHandler` (`@RestControllerAdvice` + RFC 7807 `ProblemDetail`).

---

## 4. Pages publiques & Pages administrateur

### Pages publiques (`PublicLayoutComponent`)
- `/` (Accueil complet), `/a-propos`, `/activites`, `/planning`, `/abonnements`, `/galerie`, `/contact`, `/rejoindre` (préinscription en ligne), `/mentions-legales`.
- Toutes connectées aux API publiques via `PublicApiService` avec états `loading`, `empty` et `error` (jamais de données fictives affichées silencieusement en cas de panne serveur).

### Pages administrateur (lazy-loaded sous `/admin`, `AdminLayoutComponent`)
- `/admin/login` (page autonome de connexion)
- `/admin/dashboard` (KPI réels uniquement + 5 dernières préinscriptions & 5 derniers messages)
- `/admin/activities`, `/admin/coaches`, `/admin/schedule`, `/admin/memberships`
- `/admin/gallery` (gestionnaire médias complet `TEMPORARY` / `OFFICIAL` avec upload, aperçu, remplacement, ordre et suppression)
- `/admin/news`, `/admin/messages` (paginé), `/admin/registrations` (paginé), `/admin/settings`

---

## 5. Sécurité implémentée

- **Session sécurisée HttpOnly** (`EF_SESSION`, `HttpOnly=true`, `SameSite=Lax`, `Secure=true` en profil `prod`, protection contre la fixation de session `changeSessionId`, expiration 60 min). Aucun token ni mot de passe stocké dans `localStorage`.
- **CSRF** : `CookieCsrfTokenRepository` + `SpaCsrfTokenRequestHandler` couplé à `withXsrfConfiguration` d'Angular (`XSRF-TOKEN` / `X-XSRF-TOKEN`).
- **Hachage des mots de passe** : `BCryptPasswordEncoder(12)`.
- **Protection des routes** : `adminAuthGuard` côté Angular + `hasRole("ADMIN")` côté Spring Security (`401 Unauthorized` en JSON `ProblemDetail`).
- **Anti-abus & anti-spam** : `RateLimitService` (login 5 tentatives/10 min ; contact & préinscriptions 10 soumissions/15 min), champ honeypot `website`, case de consentement obligatoire, Bean Validation stricte.
- **Sécurité des uploads** : vérification des **magic bytes** réels (JPEG, PNG, WebP) + lecture des dimensions réelles (`16×16` à `8000×8000`) + limite 5 Mo + noms UUID uniques + blocage du path traversal + en-têtes `X-Content-Type-Options: nosniff` et `X-Frame-Options: DENY`.

---

## 6. Configuration SMTP & Gestion des images

### Notifications e-mail (`MailNotificationService`)
- Pilotées par `MAIL_ENABLED`, `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_FROM`.
- Destinataire propriétaire lu dynamiquement depuis `gym_settings.contact_email` (jamais inventé).
- Templates HTML FR / AR (RTL) / EN pour : nouvelle préinscription, nouveau message de contact, et confirmation au visiteur si son e-mail est fourni.
- Si SMTP est désactivé ou indisponible, la demande reste sauvegardée en base, l'erreur est journalisée et `emailNotificationSent: false` est retourné honnêtement.

### Gestion des photos (`MediaStorageService` / `LocalMediaStorageService`)
- Aucune image Base64 en base de données.
- Interface `MediaStorageService` prête pour brancher un stockage objet S3/R2 en production sans modifier les contrôleurs.
- Les 27 visuels temporaires de galerie sont importés de façon idempotente avec `source_type = 'TEMPORARY'` (badge discret *« Visuel illustratif »*). Toute photo officielle uploadée reçoit `OFFICIAL` et le badge disparaît automatiquement.

---

## 7. Résultats réels des tests et builds

### Backend (`cd backend && .\mvnw.cmd test`)
- **Résultat** : **`Tests run: 4, Failures: 0, Errors: 0, Skipped: 0 — BUILD SUCCESS`**
- Couverture vérifiée : démarrage Spring Boot 4.0.5, Flyway `V1__init_schema.sql`, `hibernate.ddl-auto=validate`, seed idempotent, accès 401 non autorisé, login/session/logout/rate-limit 429, CRUD complet (activités, coachs, planning avec validation `endTime > startTime`, abonnements `BigDecimal`, actualités, paramètres), upload PNG valide + rejet fichier falsifié (400), contact + préinscription + honeypot + 4 e-mails simulés vérifiés sur `JavaMailSender` mocké, dashboard réel.
- **Build JAR** (`.\mvnw.cmd package -DskipTests`) : **`BUILD SUCCESS`** -> `backend/target/energy-fight-backend-1.0.0.jar`.

### Frontend (`npx ng test --watch=false` & `npm run build`)
- **Tests Vitest** : **`7 / 7 tests réussis`** (`src/app/app.spec.ts`) — shell public + bootstrap API, bascule FR/AR-RTL/EN, masquage Coachs/Avis vides, états honnêtes Planning/Tarifs, validation & soumission live Contact (`POST /api/public/contact`) et Préinscription (`POST /api/public/registrations`), intégrité des 30 médias WebP.
- **Build production Angular** (`npm run build`) : **`Application bundle generation complete — 0 erreur, 0 avertissement`** (`125.81 kB` initial compressé, toutes les pages admin en lazy chunks de 2 à 3.5 kB).

### Vérification live E2E via proxy Angular (`:4200` -> `:8080`)
- `GET /api/public/settings` -> `200 OK` (`ENERGY FIGHT`)
- `GET /api/public/gallery` -> `200 OK` (27 visuels `TEMPORARY`)
- `GET /api/admin/dashboard` (anonyme) -> `401 Unauthorized`
- `GET /api/auth/csrf` -> `200 OK` (cookie `XSRF-TOKEN`)
- `POST /api/auth/login` -> `200 OK` (session cookie HttpOnly `EF_SESSION`)
- `GET /api/admin/dashboard` (connecté) -> `200 OK` (statistiques réelles exactes)
- `POST /api/auth/logout` -> `204 No Content` -> `GET /api/admin/dashboard` -> `401 Unauthorized`
- `GET http://127.0.0.1:8080/v3/api-docs` -> `200 OK` (`ENERGY FIGHT — REST API`)

### Captures d'écran inspectées (`docs/screenshots/`)
- `desktop-home-hero.png`, `tablet-home-hero.png`, `mobile-home-hero.png`
- `desktop-activities.png`, `desktop-gallery-live.png`, `desktop-contact.png`, `mobile-contact.png`
- `desktop-registration.png` (`/rejoindre`) et `desktop-admin-login.png` (`/admin/login`)

---

## 8. Lancement local & Création du premier administrateur

1. Copiez `.env.example` en `.env` et configurez vos identifiants PostgreSQL ainsi que `ADMIN_INITIAL_EMAIL` et `ADMIN_INITIAL_PASSWORD`.
2. Lancez `.\start-dev.ps1` (ou `.\start-dev.ps1 -UseLocalH2` pour tester immédiatement sans PostgreSQL configuré).
3. En session actuelle, les deux serveurs sont actifs :
   - Frontend : `http://localhost:4200/` · Admin : `http://localhost:4200/admin/login`
   - Backend : `http://localhost:8080/` · Swagger UI : `http://localhost:8080/swagger-ui.html`

---

## 9. Guide de déploiement économique / gratuit

| Composant | Option économique recommandée | Limites des offres gratuites à connaître |
| :--- | :--- | :--- |
| **Frontend Angular** | **Vercel**, **Netlify** ou **Cloudflare Pages** (gratuit, HTTPS automatique) ou servi en statique par Spring Boot (même origine = cookies/CSRF simplifiés). | Bande passante généreuse ; prévoir proxy `/api` vers le backend si domaine séparé (recommandé : même domaine / sous-chemin `/api` via reverse proxy). |
| **Backend Spring Boot 4** | **Render** (Web Service), **Railway**, **Fly.io** ou petit VPS (~4–6 €/mois). | Les plans gratuits mettent souvent le conteneur en veille après 15 min d'inactivité (cold start ~30–50s) et ont un **disque éphémère**. |
| **PostgreSQL persistant** | **Neon** (Free Tier), **Supabase PostgreSQL**, ou PostgreSQL managé / VPS. | Stockage gratuit limité (~500 Mo) et mise en pause possible après inactivité ; activer des sauvegardes `pg_dump` planifiées. |
| **Stockage persistant des photos** | **Cloudflare R2** (10 Go gratuit / mois, 0 frais egress) ou volume persistant VPS — implémenter l'interface `MediaStorageService` existante. | **Ne jamais stocker les photos officielles sur le disque éphémère d'un hébergement gratuit** (perdu au redéploiement). |
| **SMTP** | **Brevo** (300 e-mails/jour gratuits) ou **Resend** / SMTP de votre domaine. | Limite quotidienne d'envoi ; vérifier SPF/DKIM du domaine expéditeur. |
| **Secrets & Production** | Variables d'environnement de l'hébergeur (`SPRING_PROFILES_ACTIVE=prod`, `SESSION_COOKIE_SECURE=true`, secrets DB/SMTP/Admin). | Ne jamais commiter `.env` ni activer Swagger en production (`application-prod.yml` le désactive). |

---

## 10. Informations commerciales manquantes & Notes

### À renseigner par le propriétaire (via `/admin/settings` et l'espace admin)
- Logo officiel Energy Fight + photographies réelles du club (`OFFICIAL`).
- Téléphone, WhatsApp, e-mail de contact destinataire SMTP, adresse exacte, lien Google Maps précis et horaires d'ouverture.
- Disciplines actives, coachs réels, planning hebdomadaire (`Africa/Tunis`), tarifs officiels en TND et actualités du club.

### Note d'environnement local
- PostgreSQL 18 (`postgresql-x64-18`) tourne sur cette machine mais requiert le mot de passe du compte local `postgres` (non fourni dans l'environnement), et le daemon Docker Desktop était arrêté. Les migrations SQL PostgreSQL (`V1__init_schema.sql`) ont été validées via Flyway + Hibernate `validate` en mode compatibilité PostgreSQL (`h2` profile). Dès que `.env` contiendra les identifiants PostgreSQL (ou après `docker compose up -d`), `.\start-dev.ps1` se connectera directement à PostgreSQL sur le port `5432` sans aucune modification de code.
