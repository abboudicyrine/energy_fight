package tn.energyfight.coach;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CoachRepository extends JpaRepository<Coach, Long> {
    List<Coach> findByActiveTrueOrderByDisplayOrderAscIdAsc();
    List<Coach> findAllByOrderByDisplayOrderAscIdAsc();
    long countByActiveTrue();
}
