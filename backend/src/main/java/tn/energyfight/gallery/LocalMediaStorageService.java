package tn.energyfight.gallery;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import tn.energyfight.common.BadRequestException;
import tn.energyfight.config.AppProperties;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import java.util.Set;
import java.util.UUID;

@Service
public class LocalMediaStorageService implements MediaStorageService {

    private static final Logger log = LoggerFactory.getLogger(LocalMediaStorageService.class);
    private static final Set<String> ALLOWED_FOLDERS = Set.of(
            "gallery", "activities", "coaches", "news", "logo", "general"
    );
    private static final int MAX_DIMENSION = 8000;
    private static final int MIN_DIMENSION = 16;

    private final Path rootDir;
    private final long maxBytes;

    public LocalMediaStorageService(AppProperties properties) {
        this.rootDir = Path.of(properties.media().storageDir()).toAbsolutePath().normalize();
        this.maxBytes = properties.media().maxBytes();
        try {
            Files.createDirectories(this.rootDir);
        } catch (IOException ex) {
            throw new IllegalStateException("Cannot initialize media storage directory: " + this.rootDir, ex);
        }
    }

    @Override
    public GalleryDtos.MediaUploadResponse storeImage(MultipartFile file, String folder) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Uploaded image file is empty");
        }
        if (file.getSize() > maxBytes) {
            throw new BadRequestException("Image exceeds maximum allowed size of 5 MB");
        }

        String safeFolder = (folder == null || folder.isBlank()) ? "general" : folder.trim().toLowerCase();
        if (!ALLOWED_FOLDERS.contains(safeFolder)) {
            throw new BadRequestException("Invalid target folder: " + safeFolder);
        }

        byte[] bytes;
        try {
            bytes = file.getBytes();
        } catch (IOException ex) {
            throw new BadRequestException("Unable to read uploaded file");
        }

        ImageMeta meta = inspectAndValidateImage(bytes);

        String uniqueFilename = UUID.randomUUID() + "." + meta.extension();
        Path folderPath = rootDir.resolve(safeFolder).normalize();
        if (!folderPath.startsWith(rootDir)) {
            throw new BadRequestException("Invalid storage path");
        }

        Path destination = folderPath.resolve(uniqueFilename).normalize();
        if (!destination.startsWith(folderPath)) {
            throw new BadRequestException("Invalid destination filename");
        }

        try {
            Files.createDirectories(folderPath);
            Files.write(destination, bytes, StandardOpenOption.CREATE_NEW);
        } catch (IOException ex) {
            throw new IllegalStateException("Failed to persist uploaded media file", ex);
        }

        String publicPath = "/uploads/" + safeFolder + "/" + uniqueFilename;
        return new GalleryDtos.MediaUploadResponse(publicPath, meta.contentType(), bytes.length, meta.width(), meta.height());
    }

    @Override
    public void deleteIfManaged(String publicPath) {
        if (publicPath == null || !publicPath.startsWith("/uploads/")) {
            return;
        }
        String relative = publicPath.substring("/uploads/".length());
        if (relative.contains("..") || relative.contains("\\")) {
            throw new BadRequestException("Invalid media path");
        }
        Path target = rootDir.resolve(relative).normalize();
        if (!target.startsWith(rootDir)) {
            throw new BadRequestException("Path traversal rejected");
        }
        try {
            Files.deleteIfExists(target);
        } catch (IOException ex) {
            log.warn("Could not delete media file {}: {}", target, ex.getMessage());
        }
    }

    private ImageMeta inspectAndValidateImage(byte[] bytes) {
        if (bytes.length < 16) {
            throw new BadRequestException("File is not a valid JPEG, PNG, or WebP image");
        }

        if (isJpeg(bytes)) {
            int[] dims = readImageIoDimensions(bytes);
            return new ImageMeta("jpg", "image/jpeg", dims[0], dims[1]);
        }
        if (isPng(bytes)) {
            int[] dims = readImageIoDimensions(bytes);
            return new ImageMeta("png", "image/png", dims[0], dims[1]);
        }
        if (isWebp(bytes)) {
            int[] dims = readWebpDimensions(bytes);
            return new ImageMeta("webp", "image/webp", dims[0], dims[1]);
        }

        throw new BadRequestException("Unsupported file format. Only valid JPEG, PNG, and WebP images are accepted.");
    }

    private int[] readImageIoDimensions(byte[] bytes) {
        try {
            BufferedImage img = ImageIO.read(new ByteArrayInputStream(bytes));
            if (img == null) {
                throw new BadRequestException("Corrupted or unreadable image file");
            }
            int w = img.getWidth();
            int h = img.getHeight();
            validateDimensions(w, h);
            return new int[]{w, h};
        } catch (IOException ex) {
            throw new BadRequestException("Invalid image payload");
        }
    }

    private int[] readWebpDimensions(byte[] bytes) {
        if (bytes.length < 30) {
            throw new BadRequestException("Invalid WebP header");
        }
        String chunk = new String(bytes, 12, 4);
        int width;
        int height;
        if ("VP8X".equals(chunk) && bytes.length >= 30) {
            width = 1 + ((bytes[24] & 0xFF) | ((bytes[25] & 0xFF) << 8) | ((bytes[26] & 0xFF) << 16));
            height = 1 + ((bytes[27] & 0xFF) | ((bytes[28] & 0xFF) << 8) | ((bytes[29] & 0xFF) << 16));
        } else if ("VP8 ".equals(chunk) && bytes.length >= 30) {
            width = ((bytes[26] & 0xFF) | ((bytes[27] & 0xFF) << 8)) & 0x3FFF;
            height = ((bytes[28] & 0xFF) | ((bytes[29] & 0xFF) << 8)) & 0x3FFF;
        } else if ("VP8L".equals(chunk) && bytes.length >= 25) {
            int b1 = bytes[21] & 0xFF;
            int b2 = bytes[22] & 0xFF;
            int b3 = bytes[23] & 0xFF;
            int b4 = bytes[24] & 0xFF;
            width = 1 + (b1 | ((b2 & 0x3F) << 8));
            height = 1 + (((b2 & 0xC0) >> 6) | (b3 << 2) | ((b4 & 0x0F) << 10));
        } else {
            throw new BadRequestException("Unsupported or malformed WebP structure");
        }
        validateDimensions(width, height);
        return new int[]{width, height};
    }

    private void validateDimensions(int width, int height) {
        if (width < MIN_DIMENSION || height < MIN_DIMENSION || width > MAX_DIMENSION || height > MAX_DIMENSION) {
            throw new BadRequestException("Image dimensions must be between 16x16 and 8000x8000 pixels");
        }
    }

    private static boolean isJpeg(byte[] b) {
        return (b[0] & 0xFF) == 0xFF && (b[1] & 0xFF) == 0xD8 && (b[2] & 0xFF) == 0xFF;
    }

    private static boolean isPng(byte[] b) {
        return (b[0] & 0xFF) == 0x89 && b[1] == 0x50 && b[2] == 0x4E && b[3] == 0x47
                && b[4] == 0x0D && b[5] == 0x0A && b[6] == 0x1A && b[7] == 0x0A;
    }

    private static boolean isWebp(byte[] b) {
        return b[0] == 'R' && b[1] == 'I' && b[2] == 'F' && b[3] == 'F'
                && b[8] == 'W' && b[9] == 'E' && b[10] == 'B' && b[11] == 'P';
    }

    private record ImageMeta(String extension, String contentType, int width, int height) {}
}
