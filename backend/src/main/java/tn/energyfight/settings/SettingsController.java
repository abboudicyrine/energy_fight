package tn.energyfight.settings;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
public class SettingsController {

    private final SettingsService service;

    public SettingsController(SettingsService service) {
        this.service = service;
    }

    @GetMapping("/api/public/settings")
    public SettingsDtos.SettingsResponse getPublic() {
        return service.getSettings();
    }

    @GetMapping("/api/admin/settings")
    public SettingsDtos.SettingsResponse getAdmin() {
        return service.getSettings();
    }

    @PutMapping("/api/admin/settings")
    public SettingsDtos.SettingsResponse update(@Valid @RequestBody SettingsDtos.SettingsRequest req) {
        return service.update(req);
    }
}
