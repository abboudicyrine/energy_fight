package tn.energyfight.activity;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public final class ActivityDtos {
    private ActivityDtos() {}

    public record ActivityRequest(
            @NotBlank @Size(max = 150) String nameFr,
            @NotBlank @Size(max = 150) String nameAr,
            @NotBlank @Size(max = 150) String nameEn,
            @NotBlank @Size(max = 2000) String descriptionFr,
            @NotBlank @Size(max = 2000) String descriptionAr,
            @NotBlank @Size(max = 2000) String descriptionEn,
            @Size(max = 500) String imagePath,
            boolean active,
            @Min(0) int displayOrder
    ) {}

    public record ActivityResponse(
            Long id,
            String nameFr,
            String nameAr,
            String nameEn,
            String descriptionFr,
            String descriptionAr,
            String descriptionEn,
            String imagePath,
            boolean active,
            int displayOrder
    ) {
        public static ActivityResponse from(Activity a) {
            return new ActivityResponse(
                    a.getId(), a.getNameFr(), a.getNameAr(), a.getNameEn(),
                    a.getDescriptionFr(), a.getDescriptionAr(), a.getDescriptionEn(),
                    a.getImagePath(), a.isActive(), a.getDisplayOrder()
            );
        }
    }
}
