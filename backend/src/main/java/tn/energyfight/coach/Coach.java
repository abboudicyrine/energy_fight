package tn.energyfight.coach;

import jakarta.persistence.*;

@Entity
@Table(name = "coach")
public class Coach {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "full_name", nullable = false, length = 150)
    private String fullName;

    @Column(name = "specialty_fr", nullable = false, length = 180)
    private String specialtyFr;

    @Column(name = "specialty_ar", nullable = false, length = 180)
    private String specialtyAr;

    @Column(name = "specialty_en", nullable = false, length = 180)
    private String specialtyEn;

    @Column(name = "photo_path", length = 500)
    private String photoPath;

    @Column(nullable = false)
    private boolean active = true;

    @Column(name = "display_order", nullable = false)
    private int displayOrder = 0;

    public Long getId() { return id; }
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public String getSpecialtyFr() { return specialtyFr; }
    public void setSpecialtyFr(String specialtyFr) { this.specialtyFr = specialtyFr; }
    public String getSpecialtyAr() { return specialtyAr; }
    public void setSpecialtyAr(String specialtyAr) { this.specialtyAr = specialtyAr; }
    public String getSpecialtyEn() { return specialtyEn; }
    public void setSpecialtyEn(String specialtyEn) { this.specialtyEn = specialtyEn; }
    public String getPhotoPath() { return photoPath; }
    public void setPhotoPath(String photoPath) { this.photoPath = photoPath; }
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
    public int getDisplayOrder() { return displayOrder; }
    public void setDisplayOrder(int displayOrder) { this.displayOrder = displayOrder; }
}
