package tn.energyfight.registration;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tn.energyfight.activity.Activity;
import tn.energyfight.activity.ActivityRepository;
import tn.energyfight.common.BadRequestException;
import tn.energyfight.common.PageResponse;
import tn.energyfight.common.ResourceNotFoundException;
import tn.energyfight.mail.MailNotificationService;
import tn.energyfight.membership.MembershipPlan;
import tn.energyfight.membership.MembershipPlanRepository;
import tn.energyfight.settings.GymSettings;
import tn.energyfight.settings.SettingsService;

@Service
public class RegistrationService {

    private final RegistrationRequestRepository repository;
    private final ActivityRepository activityRepository;
    private final MembershipPlanRepository membershipRepository;
    private final SettingsService settingsService;
    private final MailNotificationService mailService;

    public RegistrationService(
            RegistrationRequestRepository repository,
            ActivityRepository activityRepository,
            MembershipPlanRepository membershipRepository,
            SettingsService settingsService,
            MailNotificationService mailService
    ) {
        this.repository = repository;
        this.activityRepository = activityRepository;
        this.membershipRepository = membershipRepository;
        this.settingsService = settingsService;
        this.mailService = mailService;
    }

    @Transactional
    public RegistrationDtos.RegistrationSubmissionResponse submit(RegistrationDtos.PublicRegistrationRequest req) {
        if (req.website() != null && !req.website().isBlank()) {
            throw new BadRequestException("Spam submission rejected");
        }

        Activity activity = null;
        if (req.activityId() != null) {
            activity = activityRepository.findById(req.activityId())
                    .orElseThrow(() -> new BadRequestException("Selected activity does not exist"));
        }

        MembershipPlan plan = null;
        if (req.membershipPlanId() != null) {
            plan = membershipRepository.findById(req.membershipPlanId())
                    .orElseThrow(() -> new BadRequestException("Selected membership plan does not exist"));
        }

        RegistrationRequest entity = new RegistrationRequest();
        entity.setFullName(req.fullName().trim());
        entity.setPhone(req.phone().trim());
        entity.setEmail(req.email() != null && !req.email().isBlank() ? req.email().trim() : null);
        entity.setActivity(activity);
        entity.setMembershipPlan(plan);
        entity.setMessage(req.message() != null && !req.message().isBlank() ? req.message().trim() : null);
        entity.setStatus(RegistrationRequest.Status.NEW);

        RegistrationRequest saved = repository.save(entity);
        GymSettings settings = settingsService.getOrCreateEntity();
        boolean notified = mailService.notifyRegistration(
                settings,
                saved.getFullName(),
                saved.getPhone(),
                saved.getEmail(),
                activity != null ? activity.getNameFr() : null,
                plan != null ? plan.getNameFr() : null,
                saved.getMessage(),
                req.lang()
        );

        return new RegistrationDtos.RegistrationSubmissionResponse(
                saved.getId(), saved.getStatus(), notified, saved.getCreatedAt()
        );
    }

    public PageResponse<RegistrationDtos.RegistrationResponse> findAll(
            RegistrationRequest.Status status,
            int page,
            int size
    ) {
        PageRequest pageable = PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 50));
        Page<RegistrationRequest> result = (status != null)
                ? repository.findByStatusOrderByCreatedAtDesc(status, pageable)
                : repository.findAllByOrderByCreatedAtDesc(pageable);
        return PageResponse.from(result.map(RegistrationDtos.RegistrationResponse::from));
    }

    @Transactional
    public RegistrationDtos.RegistrationResponse updateStatus(Long id, RegistrationRequest.Status status) {
        RegistrationRequest entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Registration request not found: " + id));
        entity.setStatus(status);
        return RegistrationDtos.RegistrationResponse.from(repository.save(entity));
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Registration request not found: " + id);
        }
        repository.deleteById(id);
    }
}
