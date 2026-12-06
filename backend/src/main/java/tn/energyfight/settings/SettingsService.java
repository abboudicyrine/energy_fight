package tn.energyfight.settings;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Service
public class SettingsService {

    private final GymSettingsRepository repository;

    public SettingsService(GymSettingsRepository repository) {
        this.repository = repository;
    }

    public GymSettings getOrCreateEntity() {
        return repository.findById(1L).orElseGet(() -> {
            GymSettings defaults = new GymSettings();
            defaults.setId(1L);
            defaults.setClubName("ENERGY FIGHT");
            defaults.setAddress("El Mourouj 6, Ben Arous, Tunisie");
            defaults.setInstagramUrl("https://www.instagram.com/energyfight6/");
            defaults.setGoogleMapsUrl("https://www.google.com/maps/search/?api=1&query=El+Mourouj+6,+Ben+Arous,+Tunisia");
            defaults.setSloganFr("Plus qu'une salle de sport, un état d'esprit.");
            defaults.setSloganAr("أكثر من مجرد قاعة رياضة، إنها أسلوب حياة.");
            defaults.setSloganEn("More than a gym. A mindset.");
            defaults.setPresentationFr("À El Mourouj 6, Energy Fight rassemble celles et ceux qui choisissent la progression, la rigueur et le dépassement de soi.");
            defaults.setPresentationAr("في المروج 6، يجمع Energy Fight كل من يختار التطور والانضباط وتجاوز الذات.");
            defaults.setPresentationEn("In El Mourouj 6, Energy Fight unites driven athletes who choose discipline, intensity, and progression.");
            defaults.setUpdatedAt(Instant.now());
            return repository.save(defaults);
        });
    }

    public SettingsDtos.SettingsResponse getSettings() {
        return SettingsDtos.SettingsResponse.from(getOrCreateEntity());
    }

    @Transactional
    public SettingsDtos.SettingsResponse update(SettingsDtos.SettingsRequest req) {
        GymSettings entity = getOrCreateEntity();
        entity.setClubName(req.clubName().trim());
        entity.setLogoPath(clean(req.logoPath()));
        entity.setAddress(clean(req.address()));
        entity.setPhone(clean(req.phone()));
        entity.setWhatsapp(clean(req.whatsapp()));
        entity.setContactEmail(clean(req.contactEmail()));
        entity.setInstagramUrl(clean(req.instagramUrl()));
        entity.setFacebookUrl(clean(req.facebookUrl()));
        entity.setGoogleMapsUrl(clean(req.googleMapsUrl()));
        entity.setOpeningHours(clean(req.openingHours()));
        entity.setPresentationFr(clean(req.presentationFr()));
        entity.setPresentationAr(clean(req.presentationAr()));
        entity.setPresentationEn(clean(req.presentationEn()));
        entity.setSloganFr(clean(req.sloganFr()));
        entity.setSloganAr(clean(req.sloganAr()));
        entity.setSloganEn(clean(req.sloganEn()));
        entity.setUpdatedAt(Instant.now());
        return SettingsDtos.SettingsResponse.from(repository.save(entity));
    }

    private static String clean(String value) {
        return (value == null || value.isBlank()) ? null : value.trim();
    }
}
