package tn.energyfight.registration;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RegistrationRequestRepository extends JpaRepository<RegistrationRequest, Long> {

    @EntityGraph(attributePaths = {"activity", "membershipPlan"})
    Page<RegistrationRequest> findAllByOrderByCreatedAtDesc(Pageable pageable);

    @EntityGraph(attributePaths = {"activity", "membershipPlan"})
    Page<RegistrationRequest> findByStatusOrderByCreatedAtDesc(RegistrationRequest.Status status, Pageable pageable);

    long countByStatus(RegistrationRequest.Status status);

    @EntityGraph(attributePaths = {"activity", "membershipPlan"})
    List<RegistrationRequest> findTop5ByOrderByCreatedAtDesc();
}
