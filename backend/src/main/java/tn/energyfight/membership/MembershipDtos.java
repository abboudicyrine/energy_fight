package tn.energyfight.membership;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;

public final class MembershipDtos {
    private MembershipDtos() {}

    public record MembershipRequest(
            @NotBlank @Size(max = 150) String nameFr,
            @NotBlank @Size(max = 150) String nameAr,
            @NotBlank @Size(max = 150) String nameEn,
            @Min(1) @Max(60) int durationMonths,
            @NotNull @DecimalMin("0.00") @Digits(integer = 8, fraction = 2) BigDecimal price,
            @NotBlank @Size(max = 2000) String descriptionFr,
            @NotBlank @Size(max = 2000) String descriptionAr,
            @NotBlank @Size(max = 2000) String descriptionEn,
            boolean active,
            @Min(0) int displayOrder
    ) {}

    public record MembershipResponse(
            Long id,
            String nameFr,
            String nameAr,
            String nameEn,
            int durationMonths,
            BigDecimal price,
            String currency,
            String descriptionFr,
            String descriptionAr,
            String descriptionEn,
            boolean active,
            int displayOrder
    ) {
        public static MembershipResponse from(MembershipPlan m) {
            return new MembershipResponse(
                    m.getId(), m.getNameFr(), m.getNameAr(), m.getNameEn(),
                    m.getDurationMonths(), m.getPrice(), "TND",
                    m.getDescriptionFr(), m.getDescriptionAr(), m.getDescriptionEn(),
                    m.isActive(), m.getDisplayOrder()
            );
        }
    }
}
