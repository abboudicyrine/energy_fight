package tn.energyfight.contact;

import jakarta.validation.constraints.*;

import java.time.Instant;

public final class ContactDtos {
    private ContactDtos() {}

    public record PublicContactRequest(
            @NotBlank @Size(min = 2, max = 150) String fullName,
            @NotBlank @Pattern(regexp = "^[+0-9\\s\\-().]{6,25}$", message = "Invalid phone format") String phone,
            @Email @Size(max = 190) String email,
            @NotBlank @Size(min = 10, max = 2500) String message,
            @AssertTrue(message = "Data processing consent is required") boolean consent,
            @Size(max = 10) String lang,
            String website // Honeypot field: must remain blank
    ) {}

    public record StatusUpdateRequest(@NotNull ContactMessage.Status status) {}

    public record ContactSubmissionResponse(
            Long id,
            ContactMessage.Status status,
            boolean emailNotificationSent,
            Instant createdAt
    ) {}

    public record ContactMessageResponse(
            Long id,
            String fullName,
            String phone,
            String email,
            String message,
            ContactMessage.Status status,
            Instant createdAt
    ) {
        public static ContactMessageResponse from(ContactMessage m) {
            return new ContactMessageResponse(
                    m.getId(), m.getFullName(), m.getPhone(),
                    m.getEmail(), m.getMessage(), m.getStatus(), m.getCreatedAt()
            );
        }
    }
}
