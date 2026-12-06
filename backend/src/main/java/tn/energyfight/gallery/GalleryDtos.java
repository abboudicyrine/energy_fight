package tn.energyfight.gallery;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public final class GalleryDtos {
    private GalleryDtos() {}

    public record GalleryRequest(
            @NotBlank @Size(max = 500) String imagePath,
            @NotBlank @Size(max = 50) String category,
            @NotBlank @Size(max = 300) String altFr,
            @NotBlank @Size(max = 300) String altAr,
            @NotBlank @Size(max = 300) String altEn,
            @NotNull GalleryImage.SourceType sourceType,
            boolean active,
            @Min(0) int displayOrder
    ) {}

    public record GalleryResponse(
            Long id,
            String imagePath,
            String category,
            String altFr,
            String altAr,
            String altEn,
            GalleryImage.SourceType sourceType,
            boolean active,
            int displayOrder
    ) {
        public static GalleryResponse from(GalleryImage g) {
            return new GalleryResponse(
                    g.getId(), g.getImagePath(), g.getCategory(),
                    g.getAltFr(), g.getAltAr(), g.getAltEn(),
                    g.getSourceType(), g.isActive(), g.getDisplayOrder()
            );
        }
    }

    public record MediaUploadResponse(
            String path,
            String contentType,
            long sizeBytes,
            int width,
            int height
    ) {}
}
