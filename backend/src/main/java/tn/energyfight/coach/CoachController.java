package tn.energyfight.coach;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class CoachController {

    private final CoachService service;

    public CoachController(CoachService service) {
        this.service = service;
    }

    @GetMapping("/api/public/coaches")
    public List<CoachDtos.CoachResponse> getPublic() {
        return service.findPublic();
    }

    @GetMapping("/api/admin/coaches")
    public List<CoachDtos.CoachResponse> getAll() {
        return service.findAll();
    }

    @PostMapping("/api/admin/coaches")
    public ResponseEntity<CoachDtos.CoachResponse> create(@Valid @RequestBody CoachDtos.CoachRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(req));
    }

    @PutMapping("/api/admin/coaches/{id}")
    public CoachDtos.CoachResponse update(
            @PathVariable Long id,
            @Valid @RequestBody CoachDtos.CoachRequest req
    ) {
        return service.update(id, req);
    }

    @DeleteMapping("/api/admin/coaches/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
