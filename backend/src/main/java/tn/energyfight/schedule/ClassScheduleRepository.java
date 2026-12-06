package tn.energyfight.schedule;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ClassScheduleRepository extends JpaRepository<ClassSchedule, Long> {

    @Query("""
            SELECT s FROM ClassSchedule s
            JOIN FETCH s.activity a
            LEFT JOIN FETCH s.coach c
            WHERE s.active = true AND a.active = true
            ORDER BY s.dayOfWeek ASC, s.startTime ASC
            """)
    List<ClassSchedule> findPublicWithRelations();

    @Query("""
            SELECT s FROM ClassSchedule s
            JOIN FETCH s.activity a
            LEFT JOIN FETCH s.coach c
            ORDER BY s.dayOfWeek ASC, s.startTime ASC
            """)
    List<ClassSchedule> findAllWithRelations();
}
