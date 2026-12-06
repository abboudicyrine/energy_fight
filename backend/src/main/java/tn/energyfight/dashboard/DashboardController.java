package tn.energyfight.dashboard;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import tn.energyfight.activity.ActivityRepository;
import tn.energyfight.coach.CoachRepository;
import tn.energyfight.contact.ContactDtos;
import tn.energyfight.contact.ContactMessage;
import tn.energyfight.contact.ContactMessageRepository;
import tn.energyfight.gallery.GalleryImageRepository;
import tn.energyfight.registration.RegistrationDtos;
import tn.energyfight.registration.RegistrationRequest;
import tn.energyfight.registration.RegistrationRequestRepository;

import java.util.List;

@RestController
@RequestMapping("/api/admin/dashboard")
public class DashboardController {

    private final ActivityRepository activityRepository;
    private final CoachRepository coachRepository;
    private final RegistrationRequestRepository registrationRepository;
    private final ContactMessageRepository contactRepository;
    private final GalleryImageRepository galleryRepository;

    public DashboardController(
            ActivityRepository activityRepository,
            CoachRepository coachRepository,
            RegistrationRequestRepository registrationRepository,
            ContactMessageRepository contactRepository,
            GalleryImageRepository galleryRepository
    ) {
        this.activityRepository = activityRepository;
        this.coachRepository = coachRepository;
        this.registrationRepository = registrationRepository;
        this.contactRepository = contactRepository;
        this.galleryRepository = galleryRepository;
    }

    @GetMapping
    public DashboardResponse getSummary() {
        return new DashboardResponse(
                activityRepository.countByActiveTrue(),
                coachRepository.countByActiveTrue(),
                registrationRepository.countByStatus(RegistrationRequest.Status.NEW),
                contactRepository.countByStatus(ContactMessage.Status.NEW),
                galleryRepository.countByActiveTrue(),
                registrationRepository.findTop5ByOrderByCreatedAtDesc()
                        .stream().map(RegistrationDtos.RegistrationResponse::from).toList(),
                contactRepository.findTop5ByOrderByCreatedAtDesc()
                        .stream().map(ContactDtos.ContactMessageResponse::from).toList()
        );
    }

    public record DashboardResponse(
            long activeActivities,
            long activeCoaches,
            long newRegistrations,
            long newMessages,
            long publishedPhotos,
            List<RegistrationDtos.RegistrationResponse> recentRegistrations,
            List<ContactDtos.ContactMessageResponse> recentMessages
    ) {}
}
