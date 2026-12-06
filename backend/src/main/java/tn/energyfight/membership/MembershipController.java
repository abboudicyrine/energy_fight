package tn.energyfight.membership;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class MembershipController {

    private final MembershipService service;

    public MembershipController(MembershipService service) {
        this.service = service;
    }

    @GetMapping("/api/public/memberships")
    public List<MembershipDtos.MembershipResponse> getPublic() {
        return service.findPublic();
    }

    @GetMapping("/api/admin/memberships")
    public List<MembershipDtos.MembershipResponse> getAll() {
        return service.findAll();
    }

    @PostMapping("/api/admin/memberships")
    public ResponseEntity<MembershipDtos.MembershipResponse> create(@Valid @RequestBody MembershipDtos.MembershipRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(req));
    }

    @PutMapping("/api/admin/memberships/{id}")
    public MembershipDtos.MembershipResponse update(
            @PathVariable Long id,
            @Valid @RequestBody MembershipDtos.MembershipRequest req
    ) {
        return service.update(id, req);
    }

    @DeleteMapping("/api/admin/memberships/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
