package tn.energyfight.news;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface NewsRepository extends JpaRepository<News, Long> {
    Page<News> findByPublishedTrueOrderByPublishedAtDescIdDesc(Pageable pageable);
    Optional<News> findByIdAndPublishedTrue(Long id);
    Page<News> findAllByOrderByPublishedAtDescIdDesc(Pageable pageable);
}
