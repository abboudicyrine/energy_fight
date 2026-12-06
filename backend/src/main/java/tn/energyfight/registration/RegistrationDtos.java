package tn.energyfight.registration;

import jakarta.validation.constraints.*;

import java.time.Instant;

public final class RegistrationDtos {
    private RegistrationDtos() {}

    public record PublicRegistrationRequest(
            @NotBlank @Size(min = 2, max = 150) String fullName,
            @NotBlank @Pattern(regexp = "^[+0-9\\s\\-().]{6,25}$", message = "Invalid phone format") String phone,
            @Email @Size(max = 190) String email,
            Long activityId,
            Long membershipPlanId,
            @Size(max = 2000) String message,
            @AssertTrue(message = "Data processing consent is required") boolean consent,
            @Size(max = 10) String lang,
            String website // Honeypot field
    ) {}

    public record StatusUpdateRequest(@NotNull RegistrationRequest.Status status) {}

    public record RegistrationSubmissionResponse(
            Long id,
            RegistrationRequest.Status status,
            boolean emailNotificationSent,
            Instant createdAt
    ) {}

    public record RegistrationResponse(
            Long id,
            String fullName,
            String phone,
            String email,
            Long activityId,
            String activityNameFr,
            Long membershipPlanId,
            String membershipPlanNameFr,
            String message,
            RegistrationRequest.Status status,
            Instant createdAt
    ) {
        public static RegistrationResponse from(RegistrationRequest r) {
            return new RegistrationResponse(
                    r.getId(),
                    r.getFullName(),
                    r.getPhone(),
                    r.getEmail(),
                    r.getActivity() != null ? r.getActivity().getId() : null,
                    r.getActivity() != null ? r.getActivity().getNameFr() : null,
                    r.getMembershipPlan() != null ? r.getMembershipPlan().getId() : null,
                    r.getMembershipPlan() != null ? r.getMembershipPlan().getNameFr() : null,
                    r.getMessage(),
                    r.getStatus(),
                    r.getCreatedAt()
            );
        }
    }
}
