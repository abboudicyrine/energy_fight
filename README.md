# ENERGY FIGHT V1 — Simple Full Stack Website (El Mourouj 6, Tunisie)

Application Full Stack modulaire et sécurisée pour la salle de sport **ENERGY FIGHT** située à **El Mourouj 6, Ben Arous, Tunisie**.

- **Instagram officiel** : [@energyfight6](https://www.instagram.com/energyfight6/)
- **Frontend** : Angular 21 (Standalone, Signals, Router, Reactive Forms), Tailwind CSS 4, `@lucide/angular`, i18n **FR / AR RTL / EN**, espace administration lazy-loaded sous `/admin`.
- **Backend** : Java 21, Spring Boot 4.0.5, Spring Web MVC, Spring Data JPA, Spring Security (session HttpOnly + CSRF + BCrypt), Bean Validation, Spring Mail, PostgreSQL + Flyway, SpringDoc OpenAPI / Swagger UI.

---

## 1. Prérequis

- **Node.js** 20.19+ / npm 10+
- **Java** 21 LTS (`JAVA_HOME`)
- **PostgreSQL** 16+ (local natif OU via `docker-compose.yml` — Docker reste facultatif)

---

## 2. Configuration de l'environnement

1. Copiez `.env.example` en `.env` à la racine du workspace :
   ```powershell
   Copy-Item .env.example .env
   ```
2. Renseignez vos variables dans `.env` (ne jamais commiter `.env`) :
   - `DB_HOST`, `DB_PORT` (`5432`), `DB_NAME` (`energy_fight`), `DB_USERNAME`, `DB_PASSWORD`
   - `ADMIN_INITIAL_EMAIL` et `ADMIN_INITIAL_PASSWORD` (utilisés **uniquement** si la table `admin_user` est vide)
   - `MAIL_ENABLED`, `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_FROM`

### Optionnel : démarrer PostgreSQL + Mailpit via Docker Compose
```powershell
docker compose up -d
```
- PostgreSQL : `localhost:5432`
- Mailpit SMTP : `localhost:1025` · Interface Web Mailpit : `http://localhost:8025`

---

## 3. Lancement local

### Méthode rapide (scripts PowerShell)
```powershell
# Démarrer avec PostgreSQL (profil dev)
.\start-dev.ps1

# Ou démarrer sans configurer PostgreSQL tout de suite (H2 local compatible PostgreSQL + Flyway)
.\start-dev.ps1 -UseLocalH2

# Arrêter proprement les services démarrés
.\stop-dev.ps1
```

### Démarrage manuel
```powershell
# Terminal 1 — Backend Spring Boot (:8080)
cd backend
.\mvnw.cmd spring-boot:run

# Terminal 2 — Frontend Angular (:4200 avec proxy /api -> :8080)
npm install
npm start
```

### URLs locales
- **Site public** : `http://localhost:4200/`
- **Préinscription** : `http://localhost:4200/rejoindre`
- **Espace administration** : `http://localhost:4200/admin/login`
- **API Backend** : `http://localhost:8080/api/public/settings`
- **Swagger UI (dev uniquement)** : `http://localhost:8080/swagger-ui.html`

---

## 4. Tests et Builds de production

```powershell
# Tests d'intégration & sécurité Backend (Spring Boot + Flyway + MockMvc + Mail simulé)
cd backend
.\mvnw.cmd test

# Build JAR Backend
.\mvnw.cmd package -DskipTests

# Tests unitaires Frontend (Vitest)
cd ..
npx ng test --watch=false

# Build de production Frontend
npm run build
```

---

## 5. Création du premier administrateur

1. Définissez `ADMIN_INITIAL_EMAIL` et `ADMIN_INITIAL_PASSWORD` dans votre environnement ou `.env`.
2. Au premier démarrage du backend, `DataInitializer` crée automatiquement ce compte **uniquement si la table `admin_user` est vide**.
3. Le mot de passe est haché avec **BCrypt (force 12)**. Les redémarrages suivants ne réinitialisent jamais un compte existant.
4. Connectez-vous sur `http://localhost:4200/admin/login`.

---

## 6. Remplacement des visuels temporaires & Déploiement

- Consultez [ENERGY_FIGHT_FULLSTACK_V1_REPORT.md](ENERGY_FIGHT_FULLSTACK_V1_REPORT.md) pour le détail complet de l'architecture, du schéma SQL, des API, de la sécurité, de la configuration SMTP et du guide de déploiement économique / gratuit (avec limites des offres gratuites).
- Consultez [IMAGE_SOURCES.md](IMAGE_SOURCES.md) pour la liste et les licences des 30 visuels temporaires V1.
