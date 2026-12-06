package tn.energyfight.settings;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.Instant;

public final class SettingsDtos {
    private SettingsDtos() {}

    public record SettingsRequest(
            @NotBlank @Size(max = 150) String clubName,
            @Size(max = 500) String logoPath,
            @Size(max = 300) String address,
            @Size(max = 50) String phone,
            @Size(max = 50) String whatsapp,
            @Email @Size(max = 190) String contactEmail,
            @Size(max = 300) String instagramUrl,
            @Size(max = 300) String facebookUrl,
            @Size(max = 500) String googleMapsUrl,
            @Size(max = 1000) String openingHours,
            @Size(max = 3000) String presentationFr,
            @Size(max = 3000) String presentationAr,
            @Size(max = 3000) String presentationEn,
            @Size(max = 250) String sloganFr,
            @Size(max = 250) String sloganAr,
            @Size(max = 250) String sloganEn
    ) {}

    public record SettingsResponse(
            String clubName,
            String logoPath,
            String address,
            String phone,
            String whatsapp,
            String contactEmail,
            String instagramUrl,
            String facebookUrl,
            String googleMapsUrl,
            String openingHours,
            String presentationFr,
            String presentationAr,
            String presentationEn,
            String sloganFr,
            String sloganAr,
            String sloganEn,
            Instant updatedAt
    ) {
        public static SettingsResponse from(GymSettings s) {
            return new SettingsResponse(
                    s.getClubName(), s.getLogoPath(), s.getAddress(), s.getPhone(),
                    s.getWhatsapp(), s.getContactEmail(), s.getInstagramUrl(),
                    s.getFacebookUrl(), s.getGoogleMapsUrl(), s.getOpeningHours(),
                    s.getPresentationFr(), s.getPresentationAr(), s.getPresentationEn(),
                    s.getSloganFr(), s.getSloganAr(), s.getSloganEn(), s.getUpdatedAt()
            );
        }
    }
}
