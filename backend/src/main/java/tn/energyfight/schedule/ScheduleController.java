package tn.energyfight.schedule;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class ScheduleController {

    private final ScheduleService service;

    public ScheduleController(ScheduleService service) {
        this.service = service;
    }

    @GetMapping("/api/public/schedule")
    public List<ScheduleDtos.ScheduleResponse> getPublic() {
        return service.findPublic();
    }

    @GetMapping("/api/admin/schedule")
    public List<ScheduleDtos.ScheduleResponse> getAll() {
        return service.findAll();
    }

    @PostMapping("/api/admin/schedule")
    public ResponseEntity<ScheduleDtos.ScheduleResponse> create(@Valid @RequestBody ScheduleDtos.ScheduleRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(req));
    }

    @PutMapping("/api/admin/schedule/{id}")
    public ScheduleDtos.ScheduleResponse update(
            @PathVariable Long id,
            @Valid @RequestBody ScheduleDtos.ScheduleRequest req
    ) {
        return service.update(id, req);
    }

    @DeleteMapping("/api/admin/schedule/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
