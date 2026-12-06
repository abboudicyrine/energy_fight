package tn.energyfight.gallery;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
public class GalleryController {

    private final GalleryService galleryService;
    private final MediaStorageService mediaStorageService;

    public GalleryController(GalleryService galleryService, MediaStorageService mediaStorageService) {
        this.galleryService = galleryService;
        this.mediaStorageService = mediaStorageService;
    }

    @GetMapping("/api/public/gallery")
    public List<GalleryDtos.GalleryResponse> getPublic(@RequestParam(required = false) String category) {
        return galleryService.findPublic(category);
    }

    @GetMapping("/api/admin/gallery")
    public List<GalleryDtos.GalleryResponse> getAll() {
        return galleryService.findAll();
    }

    @PostMapping("/api/admin/gallery")
    public ResponseEntity<GalleryDtos.GalleryResponse> create(@Valid @RequestBody GalleryDtos.GalleryRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(galleryService.create(req));
    }

    @PutMapping("/api/admin/gallery/{id}")
    public GalleryDtos.GalleryResponse update(
            @PathVariable Long id,
            @Valid @RequestBody GalleryDtos.GalleryRequest req
    ) {
        return galleryService.update(id, req);
    }

    @DeleteMapping("/api/admin/gallery/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        galleryService.delete(id);
    }

    @PostMapping(value = "/api/admin/media", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<GalleryDtos.MediaUploadResponse> uploadMedia(
            @RequestPart("file") MultipartFile file,
            @RequestParam(defaultValue = "gallery") String folder
    ) {
        return ResponseEntity.status(HttpStatus.CREATED).body(mediaStorageService.storeImage(file, folder));
    }

    @DeleteMapping("/api/admin/media")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteMedia(@RequestParam String path) {
        mediaStorageService.deleteIfManaged(path);
    }
}
