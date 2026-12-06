package tn.energyfight.contact;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tn.energyfight.common.BadRequestException;
import tn.energyfight.common.PageResponse;
import tn.energyfight.common.ResourceNotFoundException;
import tn.energyfight.mail.MailNotificationService;
import tn.energyfight.settings.GymSettings;
import tn.energyfight.settings.SettingsService;

@Service
public class ContactService {

    private final ContactMessageRepository repository;
    private final SettingsService settingsService;
    private final MailNotificationService mailService;

    public ContactService(
            ContactMessageRepository repository,
            SettingsService settingsService,
            MailNotificationService mailService
    ) {
        this.repository = repository;
        this.settingsService = settingsService;
        this.mailService = mailService;
    }

    @Transactional
    public ContactDtos.ContactSubmissionResponse submit(ContactDtos.PublicContactRequest req) {
        if (req.website() != null && !req.website().isBlank()) {
            throw new BadRequestException("Spam submission rejected");
        }

        ContactMessage entity = new ContactMessage();
        entity.setFullName(req.fullName().trim());
        entity.setPhone(req.phone().trim());
        entity.setEmail(req.email() != null && !req.email().isBlank() ? req.email().trim() : null);
        entity.setMessage(req.message().trim());
        entity.setStatus(ContactMessage.Status.NEW);

        ContactMessage saved = repository.save(entity);
        GymSettings settings = settingsService.getOrCreateEntity();
        boolean notified = mailService.notifyContact(
                settings,
                saved.getFullName(),
                saved.getPhone(),
                saved.getEmail(),
                saved.getMessage(),
                req.lang()
        );

        return new ContactDtos.ContactSubmissionResponse(saved.getId(), saved.getStatus(), notified, saved.getCreatedAt());
    }

    public PageResponse<ContactDtos.ContactMessageResponse> findAll(
            ContactMessage.Status status,
            int page,
            int size
    ) {
        PageRequest pageable = PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 50));
        Page<ContactMessage> result = (status != null)
                ? repository.findByStatusOrderByCreatedAtDesc(status, pageable)
                : repository.findAllByOrderByCreatedAtDesc(pageable);
        return PageResponse.from(result.map(ContactDtos.ContactMessageResponse::from));
    }

    @Transactional
    public ContactDtos.ContactMessageResponse updateStatus(Long id, ContactMessage.Status status) {
        ContactMessage entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Contact message not found: " + id));
        entity.setStatus(status);
        return ContactDtos.ContactMessageResponse.from(repository.save(entity));
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Contact message not found: " + id);
        }
        repository.deleteById(id);
    }
}
