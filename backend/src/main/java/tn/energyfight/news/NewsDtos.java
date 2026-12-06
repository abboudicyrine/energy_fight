package tn.energyfight.news;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.Instant;

public final class NewsDtos {
    private NewsDtos() {}

    public record NewsRequest(
            @NotBlank @Size(max = 200) String titleFr,
            @NotBlank @Size(max = 200) String titleAr,
            @NotBlank @Size(max = 200) String titleEn,
            @NotBlank @Size(max = 8000) String contentFr,
            @NotBlank @Size(max = 8000) String contentAr,
            @NotBlank @Size(max = 8000) String contentEn,
            @Size(max = 500) String imagePath,
            boolean published
    ) {}

    public record NewsResponse(
            Long id,
            String titleFr,
            String titleAr,
            String titleEn,
            String contentFr,
            String contentAr,
            String contentEn,
            String imagePath,
            boolean published,
            Instant publishedAt
    ) {
        public static NewsResponse from(News n) {
            return new NewsResponse(
                    n.getId(), n.getTitleFr(), n.getTitleAr(), n.getTitleEn(),
                    n.getContentFr(), n.getContentAr(), n.getContentEn(),
                    n.getImagePath(), n.isPublished(), n.getPublishedAt()
            );
        }
    }
}
