package tn.energyfight.gallery;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface GalleryImageRepository extends JpaRepository<GalleryImage, Long> {
    List<GalleryImage> findByActiveTrueOrderByDisplayOrderAscIdAsc();
    List<GalleryImage> findByActiveTrueAndCategoryOrderByDisplayOrderAscIdAsc(String category);
    List<GalleryImage> findAllByOrderByDisplayOrderAscIdAsc();
    long countByActiveTrue();
    boolean existsByImagePath(String imagePath);
}
