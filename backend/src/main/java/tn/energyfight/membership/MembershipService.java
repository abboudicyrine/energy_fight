package tn.energyfight.membership;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tn.energyfight.common.ResourceNotFoundException;

import java.util.List;

@Service
public class MembershipService {

    private final MembershipPlanRepository repository;

    public MembershipService(MembershipPlanRepository repository) {
        this.repository = repository;
    }

    public List<MembershipDtos.MembershipResponse> findPublic() {
        return repository.findByActiveTrueOrderByDisplayOrderAscIdAsc()
                .stream().map(MembershipDtos.MembershipResponse::from).toList();
    }

    public List<MembershipDtos.MembershipResponse> findAll() {
        return repository.findAllByOrderByDisplayOrderAscIdAsc()
                .stream().map(MembershipDtos.MembershipResponse::from).toList();
    }

    @Transactional
    public MembershipDtos.MembershipResponse create(MembershipDtos.MembershipRequest req) {
        MembershipPlan entity = new MembershipPlan();
        apply(entity, req);
        return MembershipDtos.MembershipResponse.from(repository.save(entity));
    }

    @Transactional
    public MembershipDtos.MembershipResponse update(Long id, MembershipDtos.MembershipRequest req) {
        MembershipPlan entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Membership plan not found: " + id));
        apply(entity, req);
        return MembershipDtos.MembershipResponse.from(repository.save(entity));
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Membership plan not found: " + id);
        }
        repository.deleteById(id);
    }

    private static void apply(MembershipPlan entity, MembershipDtos.MembershipRequest req) {
        entity.setNameFr(req.nameFr().trim());
        entity.setNameAr(req.nameAr().trim());
        entity.setNameEn(req.nameEn().trim());
        entity.setDurationMonths(req.durationMonths());
        entity.setPrice(req.price());
        entity.setDescriptionFr(req.descriptionFr().trim());
        entity.setDescriptionAr(req.descriptionAr().trim());
        entity.setDescriptionEn(req.descriptionEn().trim());
        entity.setActive(req.active());
        entity.setDisplayOrder(req.displayOrder());
    }
}
