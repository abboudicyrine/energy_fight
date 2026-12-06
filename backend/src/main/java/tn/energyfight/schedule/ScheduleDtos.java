package tn.energyfight.schedule;

import jakarta.validation.constraints.NotNull;

import java.time.DayOfWeek;
import java.time.LocalTime;

public final class ScheduleDtos {
    private ScheduleDtos() {}

    public record ScheduleRequest(
            @NotNull Long activityId,
            Long coachId,
            @NotNull DayOfWeek dayOfWeek,
            @NotNull LocalTime startTime,
            @NotNull LocalTime endTime,
            boolean active
    ) {}

    public record ScheduleResponse(
            Long id,
            Long activityId,
            String activityNameFr,
            String activityNameAr,
            String activityNameEn,
            Long coachId,
            String coachName,
            DayOfWeek dayOfWeek,
            LocalTime startTime,
            LocalTime endTime,
            boolean active,
            String timezone
    ) {
        public static ScheduleResponse from(ClassSchedule s) {
            return new ScheduleResponse(
                    s.getId(),
                    s.getActivity().getId(),
                    s.getActivity().getNameFr(),
                    s.getActivity().getNameAr(),
                    s.getActivity().getNameEn(),
                    s.getCoach() != null ? s.getCoach().getId() : null,
                    s.getCoach() != null ? s.getCoach().getFullName() : null,
                    s.getDayOfWeek(),
                    s.getStartTime(),
                    s.getEndTime(),
                    s.isActive(),
                    "Africa/Tunis"
            );
        }
    }
}
