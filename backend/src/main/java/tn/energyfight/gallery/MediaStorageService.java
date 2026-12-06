package tn.energyfight.gallery;

import org.springframework.web.multipart.MultipartFile;

/**
 * Storage abstraction allowing local disk in dev and S3-compatible / persistent object storage in production.
 */
public interface MediaStorageService {
    GalleryDtos.MediaUploadResponse storeImage(MultipartFile file, String folder);
    void deleteIfManaged(String publicPath);
}
