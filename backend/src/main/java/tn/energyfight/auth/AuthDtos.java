package tn.energyfight.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public final class AuthDtos {
    private AuthDtos() {}

    public record LoginRequest(
            @NotBlank @Email @Size(max = 190) String email,
            @NotBlank @Size(min = 6, max = 128) String password
    ) {}

    public record AuthUserResponse(
            boolean authenticated,
            String email,
            String role
    ) {
        public static AuthUserResponse anonymous() {
            return new AuthUserResponse(false, null, null);
        }

        public static AuthUserResponse admin(String email) {
            return new AuthUserResponse(true, email, "ADMIN");
        }
    }
}
