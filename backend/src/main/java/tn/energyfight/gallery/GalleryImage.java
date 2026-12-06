package tn.energyfight.gallery;

import jakarta.persistence.*;

@Entity
@Table(name = "gallery_image")
public class GalleryImage {

    public enum SourceType {
        TEMPORARY, OFFICIAL
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "image_path", nullable = false, length = 500)
    private String imagePath;

    @Column(nullable = false, length = 50)
    private String category;

    @Column(name = "alt_fr", nullable = false, length = 300)
    private String altFr;

    @Column(name = "alt_ar", nullable = false, length = 300)
    private String altAr;

    @Column(name = "alt_en", nullable = false, length = 300)
    private String altEn;

    @Enumerated(EnumType.STRING)
    @Column(name = "source_type", nullable = false, length = 20)
    private SourceType sourceType = SourceType.OFFICIAL;

    @Column(nullable = false)
    private boolean active = true;

    @Column(name = "display_order", nullable = false)
    private int displayOrder = 0;

    public Long getId() { return id; }
    public String getImagePath() { return imagePath; }
    public void setImagePath(String imagePath) { this.imagePath = imagePath; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getAltFr() { return altFr; }
    public void setAltFr(String altFr) { this.altFr = altFr; }
    public String getAltAr() { return altAr; }
    public void setAltAr(String altAr) { this.altAr = altAr; }
    public String getAltEn() { return altEn; }
    public void setAltEn(String altEn) { this.altEn = altEn; }
    public SourceType getSourceType() { return sourceType; }
    public void setSourceType(SourceType sourceType) { this.sourceType = sourceType; }
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
    public int getDisplayOrder() { return displayOrder; }
    public void setDisplayOrder(int displayOrder) { this.displayOrder = displayOrder; }
}
