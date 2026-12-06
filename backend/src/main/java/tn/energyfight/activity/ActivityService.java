package tn.energyfight.activity;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tn.energyfight.common.ResourceNotFoundException;

import java.util.List;

@Service
public class ActivityService {

    private final ActivityRepository repository;

    public ActivityService(ActivityRepository repository) {
        this.repository = repository;
    }

    public List<ActivityDtos.ActivityResponse> findPublic() {
        return repository.findByActiveTrueOrderByDisplayOrderAscIdAsc()
                .stream().map(ActivityDtos.ActivityResponse::from).toList();
    }

    public List<ActivityDtos.ActivityResponse> findAll() {
        return repository.findAllByOrderByDisplayOrderAscIdAsc()
                .stream().map(ActivityDtos.ActivityResponse::from).toList();
    }

    @Transactional
    public ActivityDtos.ActivityResponse create(ActivityDtos.ActivityRequest req) {
        Activity entity = new Activity();
        apply(entity, req);
        return ActivityDtos.ActivityResponse.from(repository.save(entity));
    }

    @Transactional
    public ActivityDtos.ActivityResponse update(Long id, ActivityDtos.ActivityRequest req) {
        Activity entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Activity not found: " + id));
        apply(entity, req);
        return ActivityDtos.ActivityResponse.from(repository.save(entity));
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Activity not found: " + id);
        }
        repository.deleteById(id);
    }

    private static void apply(Activity entity, ActivityDtos.ActivityRequest req) {
        entity.setNameFr(req.nameFr().trim());
        entity.setNameAr(req.nameAr().trim());
        entity.setNameEn(req.nameEn().trim());
        entity.setDescriptionFr(req.descriptionFr().trim());
        entity.setDescriptionAr(req.descriptionAr().trim());
        entity.setDescriptionEn(req.descriptionEn().trim());
        entity.setImagePath(req.imagePath() != null && !req.imagePath().isBlank() ? req.imagePath().trim() : null);
        entity.setActive(req.active());
        entity.setDisplayOrder(req.displayOrder());
    }
}
