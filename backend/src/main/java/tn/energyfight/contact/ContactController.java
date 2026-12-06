package tn.energyfight.contact;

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
public class ContactController {

    private final ContactService service;
    private final RateLimitService rateLimitService;

    public ContactController(ContactService service, RateLimitService rateLimitService) {
        this.service = service;
        this.rateLimitService = rateLimitService;
    }

    @PostMapping("/api/public/contact")
    public ResponseEntity<ContactDtos.ContactSubmissionResponse> submit(
            @Valid @RequestBody ContactDtos.PublicContactRequest req,
            HttpServletRequest httpRequest
    ) {
        String key = "contact:" + AuthController.extractClientIp(httpRequest);
        rateLimitService.checkLimit(
                key,
                10,
                Duration.ofMinutes(15),
                "Too many contact requests. Please wait a few minutes."
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(service.submit(req));
    }

    @GetMapping("/api/admin/messages")
    public PageResponse<ContactDtos.ContactMessageResponse> list(
            @RequestParam(required = false) ContactMessage.Status status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        return service.findAll(status, page, size);
    }

    @PatchMapping("/api/admin/messages/{id}/status")
    public ContactDtos.ContactMessageResponse updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody ContactDtos.StatusUpdateRequest req
    ) {
        return service.updateStatus(id, req.status());
    }

    @DeleteMapping("/api/admin/messages/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
