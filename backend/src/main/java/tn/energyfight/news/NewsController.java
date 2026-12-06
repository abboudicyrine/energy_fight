package tn.energyfight.news;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.energyfight.common.PageResponse;

@RestController
public class NewsController {

    private final NewsService service;

    public NewsController(NewsService service) {
        this.service = service;
    }

    @GetMapping("/api/public/news")
    public PageResponse<NewsDtos.NewsResponse> getPublic(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return service.findPublic(page, size);
    }

    @GetMapping("/api/public/news/{id}")
    public NewsDtos.NewsResponse getPublicById(@PathVariable Long id) {
        return service.findPublicById(id);
    }

    @GetMapping("/api/admin/news")
    public PageResponse<NewsDtos.NewsResponse> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        return service.findAll(page, size);
    }

    @PostMapping("/api/admin/news")
    public ResponseEntity<NewsDtos.NewsResponse> create(@Valid @RequestBody NewsDtos.NewsRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(req));
    }

    @PutMapping("/api/admin/news/{id}")
    public NewsDtos.NewsResponse update(
            @PathVariable Long id,
            @Valid @RequestBody NewsDtos.NewsRequest req
    ) {
        return service.update(id, req);
    }

    @DeleteMapping("/api/admin/news/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
