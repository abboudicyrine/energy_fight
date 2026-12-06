package tn.energyfight.news;

import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tn.energyfight.common.PageResponse;
import tn.energyfight.common.ResourceNotFoundException;

import java.time.Instant;

@Service
public class NewsService {

    private final NewsRepository repository;

    public NewsService(NewsRepository repository) {
        this.repository = repository;
    }

    public PageResponse<NewsDtos.NewsResponse> findPublic(int page, int size) {
        int safeSize = Math.min(Math.max(size, 1), 50);
        return PageResponse.from(
                repository.findByPublishedTrueOrderByPublishedAtDescIdDesc(PageRequest.of(Math.max(page, 0), safeSize))
                        .map(NewsDtos.NewsResponse::from)
        );
    }

    public NewsDtos.NewsResponse findPublicById(Long id) {
        return repository.findByIdAndPublishedTrue(id)
                .map(NewsDtos.NewsResponse::from)
                .orElseThrow(() -> new ResourceNotFoundException("News article not found: " + id));
    }

    public PageResponse<NewsDtos.NewsResponse> findAll(int page, int size) {
        int safeSize = Math.min(Math.max(size, 1), 50);
        return PageResponse.from(
                repository.findAllByOrderByPublishedAtDescIdDesc(PageRequest.of(Math.max(page, 0), safeSize))
                        .map(NewsDtos.NewsResponse::from)
        );
    }

    @Transactional
    public NewsDtos.NewsResponse create(NewsDtos.NewsRequest req) {
        News entity = new News();
        apply(entity, req);
        return NewsDtos.NewsResponse.from(repository.save(entity));
    }

    @Transactional
    public NewsDtos.NewsResponse update(Long id, NewsDtos.NewsRequest req) {
        News entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("News article not found: " + id));
        apply(entity, req);
        return NewsDtos.NewsResponse.from(repository.save(entity));
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("News article not found: " + id);
        }
        repository.deleteById(id);
    }

    private static void apply(News entity, NewsDtos.NewsRequest req) {
        entity.setTitleFr(req.titleFr().trim());
        entity.setTitleAr(req.titleAr().trim());
        entity.setTitleEn(req.titleEn().trim());
        entity.setContentFr(req.contentFr().trim());
        entity.setContentAr(req.contentAr().trim());
        entity.setContentEn(req.contentEn().trim());
        entity.setImagePath(req.imagePath() != null && !req.imagePath().isBlank() ? req.imagePath().trim() : null);
        boolean wasPublished = entity.isPublished();
        entity.setPublished(req.published());
        if (req.published() && (!wasPublished || entity.getPublishedAt() == null)) {
            entity.setPublishedAt(Instant.now());
        } else if (!req.published()) {
            entity.setPublishedAt(null);
        }
    }
}
