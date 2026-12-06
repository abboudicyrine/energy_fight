package tn.energyfight.gallery;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tn.energyfight.common.ResourceNotFoundException;

import java.util.List;

@Service
public class GalleryService {

    private final GalleryImageRepository repository;
    private final MediaStorageService storageService;

    public GalleryService(GalleryImageRepository repository, MediaStorageService storageService) {
        this.repository = repository;
        this.storageService = storageService;
    }

    public List<GalleryDtos.GalleryResponse> findPublic(String category) {
        List<GalleryImage> items = (category != null && !category.isBlank() && !"all".equalsIgnoreCase(category))
                ? repository.findByActiveTrueAndCategoryOrderByDisplayOrderAscIdAsc(category.trim())
                : repository.findByActiveTrueOrderByDisplayOrderAscIdAsc();
        return items.stream().map(GalleryDtos.GalleryResponse::from).toList();
    }

    public List<GalleryDtos.GalleryResponse> findAll() {
        return repository.findAllByOrderByDisplayOrderAscIdAsc()
                .stream().map(GalleryDtos.GalleryResponse::from).toList();
    }

    @Transactional
    public GalleryDtos.GalleryResponse create(GalleryDtos.GalleryRequest req) {
        GalleryImage entity = new GalleryImage();
        apply(entity, req);
        return GalleryDtos.GalleryResponse.from(repository.save(entity));
    }

    @Transactional
    public GalleryDtos.GalleryResponse update(Long id, GalleryDtos.GalleryRequest req) {
        GalleryImage entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Gallery image not found: " + id));
        String oldPath = entity.getImagePath();
        apply(entity, req);
        GalleryImage saved = repository.save(entity);
        if (oldPath != null && !oldPath.equals(saved.getImagePath()) && !repository.existsByImagePath(oldPath)) {
            storageService.deleteIfManaged(oldPath);
        }
        return GalleryDtos.GalleryResponse.from(saved);
    }

    @Transactional
    public void delete(Long id) {
        GalleryImage entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Gallery image not found: " + id));
        String path = entity.getImagePath();
        repository.delete(entity);
        repository.flush();
        if (!repository.existsByImagePath(path)) {
            storageService.deleteIfManaged(path);
        }
    }

    private static void apply(GalleryImage entity, GalleryDtos.GalleryRequest req) {
        entity.setImagePath(req.imagePath().trim());
        entity.setCategory(req.category().trim().toLowerCase());
        entity.setAltFr(req.altFr().trim());
        entity.setAltAr(req.altAr().trim());
        entity.setAltEn(req.altEn().trim());
        entity.setSourceType(req.sourceType());
        entity.setActive(req.active());
        entity.setDisplayOrder(req.displayOrder());
    }
}
