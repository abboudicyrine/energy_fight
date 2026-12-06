package tn.energyfight.activity;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ActivityRepository extends JpaRepository<Activity, Long> {
    List<Activity> findByActiveTrueOrderByDisplayOrderAscIdAsc();
    List<Activity> findAllByOrderByDisplayOrderAscIdAsc();
    long countByActiveTrue();
}
