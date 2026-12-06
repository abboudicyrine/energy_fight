package tn.energyfight.activity;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class ActivityController {

    private final ActivityService service;

    public ActivityController(ActivityService service) {
        this.service = service;
    }

    @GetMapping("/api/public/activities")
    public List<ActivityDtos.ActivityResponse> getPublic() {
        return service.findPublic();
    }

    @GetMapping("/api/admin/activities")
    public List<ActivityDtos.ActivityResponse> getAll() {
        return service.findAll();
    }

    @PostMapping("/api/admin/activities")
    public ResponseEntity<ActivityDtos.ActivityResponse> create(@Valid @RequestBody ActivityDtos.ActivityRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(req));
    }

    @PutMapping("/api/admin/activities/{id}")
    public ActivityDtos.ActivityResponse update(
            @PathVariable Long id,
            @Valid @RequestBody ActivityDtos.ActivityRequest req
    ) {
        return service.update(id, req);
    }

    @DeleteMapping("/api/admin/activities/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
