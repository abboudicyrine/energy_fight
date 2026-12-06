package tn.energyfight.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

import java.util.List;

@ConfigurationProperties(prefix = "app")
public record AppProperties(
        String timezone,
        Cors cors,
        Admin admin,
        Media media,
        Mail mail,
        Seed seed
) {
    public record Cors(List<String> allowedOrigins) {}

    public record Admin(String initialEmail, String initialPassword) {}

    public record Media(String storageDir, long maxBytes) {}

    public record Mail(boolean enabled, String from) {}

    public record Seed(boolean enabled) {}
}
