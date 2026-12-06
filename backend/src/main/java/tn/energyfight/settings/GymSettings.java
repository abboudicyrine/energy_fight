package tn.energyfight.settings;

import jakarta.persistence.*;

import java.time.Instant;

@Entity
@Table(name = "gym_settings")
public class GymSettings {

    @Id
    private Long id = 1L;

    @Column(name = "club_name", nullable = false, length = 150)
    private String clubName;

    @Column(name = "logo_path", length = 500)
    private String logoPath;

    @Column(length = 300)
    private String address;

    @Column(length = 50)
    private String phone;

    @Column(length = 50)
    private String whatsapp;

    @Column(name = "contact_email", length = 190)
    private String contactEmail;

    @Column(name = "instagram_url", length = 300)
    private String instagramUrl;

    @Column(name = "facebook_url", length = 300)
    private String facebookUrl;

    @Column(name = "google_maps_url", length = 500)
    private String googleMapsUrl;

    @Column(name = "opening_hours", columnDefinition = "TEXT")
    private String openingHours;

    @Column(name = "presentation_fr", columnDefinition = "TEXT")
    private String presentationFr;

    @Column(name = "presentation_ar", columnDefinition = "TEXT")
    private String presentationAr;

    @Column(name = "presentation_en", columnDefinition = "TEXT")
    private String presentationEn;

    @Column(name = "slogan_fr", length = 250)
    private String sloganFr;

    @Column(name = "slogan_ar", length = 250)
    private String sloganAr;

    @Column(name = "slogan_en", length = 250)
    private String sloganEn;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt = Instant.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getClubName() { return clubName; }
    public void setClubName(String clubName) { this.clubName = clubName; }
    public String getLogoPath() { return logoPath; }
    public void setLogoPath(String logoPath) { this.logoPath = logoPath; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getWhatsapp() { return whatsapp; }
    public void setWhatsapp(String whatsapp) { this.whatsapp = whatsapp; }
    public String getContactEmail() { return contactEmail; }
    public void setContactEmail(String contactEmail) { this.contactEmail = contactEmail; }
    public String getInstagramUrl() { return instagramUrl; }
    public void setInstagramUrl(String instagramUrl) { this.instagramUrl = instagramUrl; }
    public String getFacebookUrl() { return facebookUrl; }
    public void setFacebookUrl(String facebookUrl) { this.facebookUrl = facebookUrl; }
    public String getGoogleMapsUrl() { return googleMapsUrl; }
    public void setGoogleMapsUrl(String googleMapsUrl) { this.googleMapsUrl = googleMapsUrl; }
    public String getOpeningHours() { return openingHours; }
    public void setOpeningHours(String openingHours) { this.openingHours = openingHours; }
    public String getPresentationFr() { return presentationFr; }
    public void setPresentationFr(String presentationFr) { this.presentationFr = presentationFr; }
    public String getPresentationAr() { return presentationAr; }
    public void setPresentationAr(String presentationAr) { this.presentationAr = presentationAr; }
    public String getPresentationEn() { return presentationEn; }
    public void setPresentationEn(String presentationEn) { this.presentationEn = presentationEn; }
    public String getSloganFr() { return sloganFr; }
    public void setSloganFr(String sloganFr) { this.sloganFr = sloganFr; }
    public String getSloganAr() { return sloganAr; }
    public void setSloganAr(String sloganAr) { this.sloganAr = sloganAr; }
    public String getSloganEn() { return sloganEn; }
    public void setSloganEn(String sloganEn) { this.sloganEn = sloganEn; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
