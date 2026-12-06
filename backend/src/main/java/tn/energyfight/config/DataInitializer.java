package tn.energyfight.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import tn.energyfight.auth.AdminUser;
import tn.energyfight.auth.AdminUserRepository;
import tn.energyfight.gallery.GalleryImage;
import tn.energyfight.gallery.GalleryImageRepository;
import tn.energyfight.settings.SettingsService;

import java.util.List;

/**
 * Idempotent initial bootstrap:
 * 1. Creates the first admin user from env vars ONLY when admin_user table is empty.
 *    Never resets or overwrites an existing admin password.
 * 2. Ensures singleton gym_settings row exists with strictly confirmed club data only.
 * 3. Imports existing TEMPORARY stock gallery images ONCE if gallery_image is empty.
 *    Does NOT invent activities, coaches, pricing, schedule, or news.
 */
@Component
public class DataInitializer implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final AppProperties properties;
    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final SettingsService settingsService;
    private final GalleryImageRepository galleryImageRepository;

    public DataInitializer(
            AppProperties properties,
            AdminUserRepository adminUserRepository,
            PasswordEncoder passwordEncoder,
            SettingsService settingsService,
            GalleryImageRepository galleryImageRepository
    ) {
        this.properties = properties;
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
        this.settingsService = settingsService;
        this.galleryImageRepository = galleryImageRepository;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        bootstrapFirstAdmin();
        settingsService.getOrCreateEntity();
        if (properties.seed() != null && properties.seed().enabled()) {
            seedTemporaryGalleryIfEmpty();
        }
    }

    private void bootstrapFirstAdmin() {
        if (adminUserRepository.count() > 0) {
            return;
        }
        String email = properties.admin() != null ? properties.admin().initialEmail() : null;
        String password = properties.admin() != null ? properties.admin().initialPassword() : null;

        if (email == null || email.isBlank() || password == null || password.isBlank()) {
            log.warn("No admin account exists and ADMIN_INITIAL_EMAIL / ADMIN_INITIAL_PASSWORD are not set.");
            return;
        }

        AdminUser admin = new AdminUser();
        admin.setEmail(email.trim().toLowerCase());
        admin.setPasswordHash(passwordEncoder.encode(password));
        admin.setActive(true);
        adminUserRepository.save(admin);
        log.info("Bootstrapped initial administrator account: {}", admin.getEmail());
    }

    private void seedTemporaryGalleryIfEmpty() {
        if (galleryImageRepository.count() > 0) {
            return;
        }
        List<SeedPhoto> photos = List.of(
                new SeedPhoto("/assets/images/salle/temporary/salle-modern-mirrors.webp", "salle",
                        "Intérieur sombre haut de gamme (visuel illustratif)", "قاعة رياضية حديثة (صورة توضيحية)", "Dark architectural gym studio (illustrative)"),
                new SeedPhoto("/assets/images/salle/temporary/salle-gym-overview.webp", "salle",
                        "Plateau de musculation multi-zones (visuel illustratif)", "فضاء تدريبي متعدد المناطق (صورة توضيحية)", "Multi-zone training floor (illustrative)"),
                new SeedPhoto("/assets/images/salle/temporary/salle-spacious-floor.webp", "salle",
                        "Espace fitness ouvert et lumineux (visuel illustratif)", "قاعة لياقة واسعة (صورة توضيحية)", "Spacious fitness club layout (illustrative)"),
                new SeedPhoto("/assets/images/musculation/temporary/muscu-dumbbell-rack.webp", "musculation",
                        "Rangée d'haltères professionnels (visuel illustratif)", "صف من الأثقال اليدوية (صورة توضيحية)", "Professional dumbbell rack (illustrative)"),
                new SeedPhoto("/assets/images/musculation/temporary/muscu-barbell-lift.webp", "musculation",
                        "Force explosive à la barre olympique (visuel illustratif)", "تدريب القوة بالبار الأولمبي (صورة توضيحية)", "Olympic barbell strength lift (illustrative)"),
                new SeedPhoto("/assets/images/musculation/temporary/muscu-black-barbell.webp", "musculation",
                        "Barre olympique chargée au sol (visuel illustratif)", "بار أولمبي محمل بأقراص سوداء (صورة توضيحية)", "Loaded black barbell setup (illustrative)"),
                new SeedPhoto("/assets/images/musculation/temporary/muscu-barbell-rack.webp", "musculation",
                        "Rack de puissance et musculation (visuel illustratif)", "جهاز السكوات والقوة (صورة توضيحية)", "Power rack training station (illustrative)"),
                new SeedPhoto("/assets/images/musculation/temporary/muscu-dumbbells-zone.webp", "musculation",
                        "Disques calibrés et charges lourdes (visuel illustratif)", "أقراص وأوزان الحديد (صورة توضيحية)", "Heavy iron weight plates (illustrative)"),
                new SeedPhoto("/assets/images/musculation/temporary/muscu-plate-loading.webp", "musculation",
                        "Préparation de charge en salle (visuel illustratif)", "تجهيز الأوزان قبل التمرين (صورة توضيحية)", "Loading dumbbell plates (illustrative)"),
                new SeedPhoto("/assets/images/cardio/temporary/cardio-erg-machines.webp", "cardio",
                        "Zone ergomètres et rameurs (visuel illustratif)", "منطقة أجهزة التجديف والكارديو (صورة توضيحية)", "Ergometers and cardio zone (illustrative)"),
                new SeedPhoto("/assets/images/cardio/temporary/cardio-treadmill-sprint.webp", "cardio",
                        "Sprint et endurance sur tapis (visuel illustratif)", "جري سريع على جهاز المشي (صورة توضيحية)", "Treadmill sprint workout (illustrative)"),
                new SeedPhoto("/assets/images/cardio/temporary/cardio-treadmill-endurance.webp", "cardio",
                        "Cardio training haute intensité (visuel illustratif)", "تدريب الكارديو عالي الكثافة (صورة توضيحية)", "High-intensity cardio session (illustrative)"),
                new SeedPhoto("/assets/images/boxe/temporary/boxe-gloves-closeup.webp", "boxe",
                        "Gants de boxe noirs (visuel illustratif)", "قفازات ملاكمة سوداء (صورة توضيحية)", "Black boxing gloves close-up (illustrative)"),
                new SeedPhoto("/assets/images/boxe/temporary/boxe-heavy-bag-dark.webp", "boxe",
                        "Sac de frappe noir en salle tamisée (visuel illustratif)", "كيس ملاكمة أسود معلق (صورة توضيحية)", "Heavy punching bag in dark gym (illustrative)"),
                new SeedPhoto("/assets/images/boxe/temporary/boxe-bag-training.webp", "boxe",
                        "Travail explosif au sac de frappe (visuel illustratif)", "تمرين ضرب قوي على كيس الملاكمة (صورة توضيحية)", "Explosive heavy bag punching (illustrative)"),
                new SeedPhoto("/assets/images/boxe/temporary/boxe-hanging-bag-soft.webp", "boxe",
                        "Salle de boxe avec sacs et tatamis (visuel illustratif)", "قاعة ملاكمة بأكياس وبساط (صورة توضيحية)", "Boxing studio with heavy bags (illustrative)"),
                new SeedPhoto("/assets/images/boxe/temporary/boxe-ring-match.webp", "boxe",
                        "Sparring technique sur ring (visuel illustratif)", "سبارينغ ملاكمة على الحلبة (صورة توضيحية)", "Technical ring sparring (illustrative)"),
                new SeedPhoto("/assets/images/boxe/temporary/boxe-bag-coaching.webp", "boxe",
                        "Séance de boxe encadrée au sac (visuel illustratif)", "تدريب ملاكمة مؤطر على الكيس (صورة توضيحية)", "Guided heavy bag boxing session (illustrative)"),
                new SeedPhoto("/assets/images/sports-combat/temporary/combat-high-kick.webp", "sports-combat",
                        "Coup de pied haut en kickboxing (visuel illustratif)", "ركلة عالية في الكيك بوكسينغ (صورة توضيحية)", "Kickboxing high kick drill (illustrative)"),
                new SeedPhoto("/assets/images/sports-combat/temporary/combat-kickboxing-pad.webp", "sports-combat",
                        "Travail aux paos en kickboxing (visuel illustratif)", "تدريب ركلات على الوسائد (صورة توضيحية)", "Kickboxing pad striking drill (illustrative)"),
                new SeedPhoto("/assets/images/sports-combat/temporary/combat-mma-sparring.webp", "sports-combat",
                        "Entraînement MMA en cage (visuel illustratif)", "تدريب الفنون القتالية المختلطة MMA (صورة توضيحية)", "MMA cage sparring session (illustrative)"),
                new SeedPhoto("/assets/images/sports-combat/temporary/combat-heavy-kick.webp", "sports-combat",
                        "Combattant au sac lourd (visuel illustratif)", "مقاتل يتدرب على الكيس الثقيل (صورة توضيحية)", "Fighter heavy bag conditioning (illustrative)"),
                new SeedPhoto("/assets/images/sports-combat/temporary/combat-martial-salute.webp", "sports-combat",
                        "Respect et valeurs martiales (visuel illustratif)", "الاحترام والقيم القتالية (صورة توضيحية)", "Martial respect and discipline (illustrative)"),
                new SeedPhoto("/assets/images/fitness/temporary/fitness-functional-training.webp", "fitness",
                        "Fitness fonctionnel et renforcement (visuel illustratif)", "اللياقة الوظيفية والتقوية (صورة توضيحية)", "Functional fitness training (illustrative)"),
                new SeedPhoto("/assets/images/fitness/temporary/fitness-hiit-conditioning.webp", "fitness",
                        "Coaching et circuit HIIT (visuel illustratif)", "تدريب شخصي وحصة لياقة مكثفة (صورة توضيحية)", "Coaching and HIIT circuit (illustrative)"),
                new SeedPhoto("/assets/images/fitness/temporary/fitness-athletic-bars.webp", "fitness",
                        "Conditionnement athlétique (visuel illustratif)", "الإعداد البدني الرياضي (صورة توضيحية)", "Athletic conditioning silhouette (illustrative)"),
                new SeedPhoto("/assets/images/fitness/temporary/fitness-strength-focus.webp", "fitness",
                        "Concentration et renforcement (visuel illustratif)", "تركيز وتقوية عضلية (صورة توضيحية)", "Focused strength workout (illustrative)")
        );

        int order = 1;
        for (SeedPhoto p : photos) {
            GalleryImage entity = new GalleryImage();
            entity.setImagePath(p.path());
            entity.setCategory(p.category());
            entity.setAltFr(p.altFr());
            entity.setAltAr(p.altAr());
            entity.setAltEn(p.altEn());
            entity.setSourceType(GalleryImage.SourceType.TEMPORARY);
            entity.setActive(true);
            entity.setDisplayOrder(order++);
            galleryImageRepository.save(entity);
        }
        log.info("Imported {} existing TEMPORARY gallery visuals idempotently.", photos.size());
    }

    private record SeedPhoto(String path, String category, String altFr, String altAr, String altEn) {}
}
