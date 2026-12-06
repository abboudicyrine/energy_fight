package tn.energyfight.coach;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public final class CoachDtos {
    private CoachDtos() {}

    public record CoachRequest(
            @NotBlank @Size(max = 150) String fullName,
            @NotBlank @Size(max = 180) String specialtyFr,
            @NotBlank @Size(max = 180) String specialtyAr,
            @NotBlank @Size(max = 180) String specialtyEn,
            @Size(max = 500) String photoPath,
            boolean active,
            @Min(0) int displayOrder
    ) {}

    public record CoachResponse(
            Long id,
            String fullName,
            String specialtyFr,
            String specialtyAr,
            String specialtyEn,
            String photoPath,
            boolean active,
            int displayOrder
    ) {
        public static CoachResponse from(Coach c) {
            return new CoachResponse(
                    c.getId(), c.getFullName(),
                    c.getSpecialtyFr(), c.getSpecialtyAr(), c.getSpecialtyEn(),
                    c.getPhotoPath(), c.isActive(), c.getDisplayOrder()
            );
        }
    }
}
