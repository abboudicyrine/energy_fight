package tn.energyfight.registration;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.energyfight.auth.AuthController;
import tn.energyfight.common.PageResponse;
import tn.energyfight.security.RateLimitService;

import java.time.Duration;

@RestController
public class RegistrationController {

    private final RegistrationService service;
    private final RateLimitService rateLimitService;

    public RegistrationController(RegistrationService service, RateLimitService rateLimitService) {
        this.service = service;
        this.rateLimitService = rateLimitService;
    }

    @PostMapping("/api/public/registrations")
    public ResponseEntity<RegistrationDtos.RegistrationSubmissionResponse> submit(
            @Valid @RequestBody RegistrationDtos.PublicRegistrationRequest req,
            HttpServletRequest httpRequest
    ) {
        String key = "registration:" + AuthController.extractClientIp(httpRequest);
        rateLimitService.checkLimit(
                key,
                10,
                Duration.ofMinutes(15),
                "Too many registration requests. Please wait a few minutes."
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(service.submit(req));
    }

    @GetMapping("/api/admin/registrations")
    public PageResponse<RegistrationDtos.RegistrationResponse> list(
            @RequestParam(required = false) RegistrationRequest.Status status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        return service.findAll(status, page, size);
    }

    @PatchMapping("/api/admin/registrations/{id}/status")
    public RegistrationDtos.RegistrationResponse updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody RegistrationDtos.StatusUpdateRequest req
    ) {
        return service.updateStatus(id, req.status());
    }

    @DeleteMapping("/api/admin/registrations/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
