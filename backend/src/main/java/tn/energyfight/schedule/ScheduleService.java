package tn.energyfight.schedule;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tn.energyfight.activity.Activity;
import tn.energyfight.activity.ActivityRepository;
import tn.energyfight.coach.Coach;
import tn.energyfight.coach.CoachRepository;
import tn.energyfight.common.BadRequestException;
import tn.energyfight.common.ResourceNotFoundException;

import java.util.Comparator;
import java.util.List;

@Service
public class ScheduleService {

    private final ClassScheduleRepository repository;
    private final ActivityRepository activityRepository;
    private final CoachRepository coachRepository;

    public ScheduleService(
            ClassScheduleRepository repository,
            ActivityRepository activityRepository,
            CoachRepository coachRepository
    ) {
        this.repository = repository;
        this.activityRepository = activityRepository;
        this.coachRepository = coachRepository;
    }

    public List<ScheduleDtos.ScheduleResponse> findPublic() {
        return repository.findPublicWithRelations().stream()
                .sorted(Comparator.comparingInt((ClassSchedule s) -> s.getDayOfWeek().getValue())
                        .thenComparing(ClassSchedule::getStartTime))
                .map(ScheduleDtos.ScheduleResponse::from)
                .toList();
    }

    public List<ScheduleDtos.ScheduleResponse> findAll() {
        return repository.findAllWithRelations().stream()
                .sorted(Comparator.comparingInt((ClassSchedule s) -> s.getDayOfWeek().getValue())
                        .thenComparing(ClassSchedule::getStartTime))
                .map(ScheduleDtos.ScheduleResponse::from)
                .toList();
    }

    @Transactional
    public ScheduleDtos.ScheduleResponse create(ScheduleDtos.ScheduleRequest req) {
        ClassSchedule entity = new ClassSchedule();
        apply(entity, req);
        return ScheduleDtos.ScheduleResponse.from(repository.save(entity));
    }

    @Transactional
    public ScheduleDtos.ScheduleResponse update(Long id, ScheduleDtos.ScheduleRequest req) {
        ClassSchedule entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Schedule entry not found: " + id));
        apply(entity, req);
        return ScheduleDtos.ScheduleResponse.from(repository.save(entity));
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Schedule entry not found: " + id);
        }
        repository.deleteById(id);
    }

    private void apply(ClassSchedule entity, ScheduleDtos.ScheduleRequest req) {
        if (!req.endTime().isAfter(req.startTime())) {
            throw new BadRequestException("End time must be after start time");
        }
        Activity activity = activityRepository.findById(req.activityId())
                .orElseThrow(() -> new ResourceNotFoundException("Activity not found: " + req.activityId()));
        Coach coach = null;
        if (req.coachId() != null) {
            coach = coachRepository.findById(req.coachId())
                    .orElseThrow(() -> new ResourceNotFoundException("Coach not found: " + req.coachId()));
        }
        entity.setActivity(activity);
        entity.setCoach(coach);
        entity.setDayOfWeek(req.dayOfWeek());
        entity.setStartTime(req.startTime());
        entity.setEndTime(req.endTime());
        entity.setActive(req.active());
    }
}
