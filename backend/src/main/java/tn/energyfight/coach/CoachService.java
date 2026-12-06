package tn.energyfight.coach;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tn.energyfight.common.ResourceNotFoundException;

import java.util.List;

@Service
public class CoachService {

    private final CoachRepository repository;

    public CoachService(CoachRepository repository) {
        this.repository = repository;
    }

    public List<CoachDtos.CoachResponse> findPublic() {
        return repository.findByActiveTrueOrderByDisplayOrderAscIdAsc()
                .stream().map(CoachDtos.CoachResponse::from).toList();
    }

    public List<CoachDtos.CoachResponse> findAll() {
        return repository.findAllByOrderByDisplayOrderAscIdAsc()
                .stream().map(CoachDtos.CoachResponse::from).toList();
    }

    @Transactional
    public CoachDtos.CoachResponse create(CoachDtos.CoachRequest req) {
        Coach entity = new Coach();
        apply(entity, req);
        return CoachDtos.CoachResponse.from(repository.save(entity));
    }

    @Transactional
    public CoachDtos.CoachResponse update(Long id, CoachDtos.CoachRequest req) {
        Coach entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Coach not found: " + id));
        apply(entity, req);
        return CoachDtos.CoachResponse.from(repository.save(entity));
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Coach not found: " + id);
        }
        repository.deleteById(id);
    }

    private static void apply(Coach entity, CoachDtos.CoachRequest req) {
        entity.setFullName(req.fullName().trim());
        entity.setSpecialtyFr(req.specialtyFr().trim());
        entity.setSpecialtyAr(req.specialtyAr().trim());
        entity.setSpecialtyEn(req.specialtyEn().trim());
        entity.setPhotoPath(req.photoPath() != null && !req.photoPath().isBlank() ? req.photoPath().trim() : null);
        entity.setActive(req.active());
        entity.setDisplayOrder(req.displayOrder());
    }
}
