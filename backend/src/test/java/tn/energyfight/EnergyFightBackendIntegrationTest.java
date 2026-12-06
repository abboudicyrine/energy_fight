package tn.energyfight;

import jakarta.mail.Session;
import jakarta.mail.internet.MimeMessage;
import org.junit.jupiter.api.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import tn.energyfight.security.RateLimitService;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.util.Properties;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
class EnergyFightBackendIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private RateLimitService rateLimitService;

    @MockitoBean
    private JavaMailSender mailSender;

    @BeforeEach
    void setupMailMock() {
        rateLimitService.clearAll();
        when(mailSender.createMimeMessage()).thenAnswer(inv -> new MimeMessage(Session.getInstance(new Properties())));
        doNothing().when(mailSender).send(any(MimeMessage.class));
    }

    private MockHttpSession loginAsAdmin() throws Exception {
        MvcResult result = mockMvc.perform(post("/api/auth/login")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"admin-test@energyfight.local","password":"StrongTestPassword123!"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.authenticated").value(true))
                .andExpect(jsonPath("$.role").value("ADMIN"))
                .andReturn();
        return (MockHttpSession) result.getRequest().getSession(false);
    }

    @Test
    @Order(1)
    void unauthorizedAdminEndpointsAreBlocked() throws Exception {
        mockMvc.perform(get("/api/admin/dashboard"))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/api/admin/messages"))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/api/auth/me"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.authenticated").value(false));
    }

    @Test
    @Order(2)
    void initialDataSeededIdempotentlyWithoutInventedCommercialData() throws Exception {
        mockMvc.perform(get("/api/public/settings"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.clubName").value("ENERGY FIGHT"))
                .andExpect(jsonPath("$.instagramUrl").value("https://www.instagram.com/energyfight6/"));

        mockMvc.perform(get("/api/public/gallery"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(27))
                .andExpect(jsonPath("$[0].sourceType").value("TEMPORARY"));

        mockMvc.perform(get("/api/public/coaches"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(0));

        mockMvc.perform(get("/api/public/memberships"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(0));
    }

    @Test
    @Order(3)
    void adminLoginSessionLogoutAndRateLimitWork() throws Exception {
        MockHttpSession session = loginAsAdmin();

        mockMvc.perform(get("/api/auth/me").session(session))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.authenticated").value(true))
                .andExpect(jsonPath("$.email").value("admin-test@energyfight.local"));

        mockMvc.perform(post("/api/auth/logout").session(session).with(csrf()))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/admin/dashboard").session(session))
                .andExpect(status().isUnauthorized());

        // Brute-force protection: 5 failures allowed, 6th blocked with 429
        for (int i = 0; i < 5; i++) {
            mockMvc.perform(post("/api/auth/login")
                            .with(csrf())
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("""
                                    {"email":"admin-test@energyfight.local","password":"WrongPassword123!"}
                                    """))
                    .andExpect(status().isUnauthorized());
        }
        mockMvc.perform(post("/api/auth/login")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"admin-test@energyfight.local","password":"WrongPassword123!"}
                                """))
                .andExpect(status().isTooManyRequests());
    }

    @Test
    @Order(4)
    void fullCrudForActivitiesCoachesScheduleMembershipsNewsSettingsAndGallery() throws Exception {
        MockHttpSession session = loginAsAdmin();

        // 1. Activity CRUD
        MvcResult actRes = mockMvc.perform(post("/api/admin/activities")
                        .session(session).with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "nameFr":"Boxe Anglaise","nameAr":"الملاكمة","nameEn":"Boxing",
                                  "descriptionFr":"Travail technique et sac.","descriptionAr":"تدريب تقني.","descriptionEn":"Technical boxing.",
                                  "imagePath":"/assets/images/boxe/temporary/boxe-bag-training.webp",
                                  "active":true,"displayOrder":1
                                }
                                """))
                .andExpect(status().isCreated())
                .andReturn();
        long activityId = objectMapper.readTree(actRes.getResponse().getContentAsString()).get("id").asLong();

        mockMvc.perform(get("/api/public/activities"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].nameFr").value("Boxe Anglaise"));

        // 2. Coach CRUD
        MvcResult coachRes = mockMvc.perform(post("/api/admin/coaches")
                        .session(session).with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "fullName":"Coach Test","specialtyFr":"Boxe","specialtyAr":"ملاكمة","specialtyEn":"Boxing",
                                  "photoPath":null,"active":true,"displayOrder":1
                                }
                                """))
                .andExpect(status().isCreated())
                .andReturn();
        long coachId = objectMapper.readTree(coachRes.getResponse().getContentAsString()).get("id").asLong();

        mockMvc.perform(get("/api/public/coaches"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].fullName").value("Coach Test"));

        // 3. Schedule CRUD (valid + invalid endTime <= startTime)
        mockMvc.perform(post("/api/admin/schedule")
                        .session(session).with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"activityId":%d,"coachId":%d,"dayOfWeek":"MONDAY","startTime":"19:00","endTime":"18:00","active":true}
                                """.formatted(activityId, coachId)))
                .andExpect(status().isBadRequest());

        mockMvc.perform(post("/api/admin/schedule")
                        .session(session).with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"activityId":%d,"coachId":%d,"dayOfWeek":"MONDAY","startTime":"18:00","endTime":"19:30","active":true}
                                """.formatted(activityId, coachId)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.timezone").value("Africa/Tunis"));

        mockMvc.perform(get("/api/public/schedule"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].activityNameFr").value("Boxe Anglaise"))
                .andExpect(jsonPath("$[0].coachName").value("Coach Test"));

        // 4. Membership Plan CRUD (BigDecimal TND)
        MvcResult planRes = mockMvc.perform(post("/api/admin/memberships")
                        .session(session).with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "nameFr":"Mensuel","nameAr":"شهري","nameEn":"Monthly",
                                  "durationMonths":1,"price":95.00,
                                  "descriptionFr":"Accès complet.","descriptionAr":"دخول كامل.","descriptionEn":"Full access.",
                                  "active":true,"displayOrder":1
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.currency").value("TND"))
                .andReturn();
        long planId = objectMapper.readTree(planRes.getResponse().getContentAsString()).get("id").asLong();

        // 5. News CRUD + Publish visibility
        MvcResult newsRes = mockMvc.perform(post("/api/admin/news")
                        .session(session).with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "titleFr":"Ouverture saison","titleAr":"افتتاح الموسم","titleEn":"Season Opening",
                                  "contentFr":"Nouveaux créneaux disponibles.","contentAr":"مواعيد جديدة.","contentEn":"New sessions open.",
                                  "imagePath":null,"published":true
                                }
                                """))
                .andExpect(status().isCreated())
                .andReturn();
        long newsId = objectMapper.readTree(newsRes.getResponse().getContentAsString()).get("id").asLong();

        mockMvc.perform(get("/api/public/news/" + newsId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.titleFr").value("Ouverture saison"));

        // 6. Settings Update (sets owner email for simulated SMTP notifications)
        mockMvc.perform(put("/api/admin/settings")
                        .session(session).with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "clubName":"ENERGY FIGHT",
                                  "address":"El Mourouj 6, Ben Arous, Tunisie",
                                  "contactEmail":"owner-test@energyfight.local",
                                  "instagramUrl":"https://www.instagram.com/energyfight6/",
                                  "openingHours":"Lun-Dim 07:00-22:00"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.contactEmail").value("owner-test@energyfight.local"));

        // 7. Media upload valid PNG vs invalid spoofed payload
        ByteArrayOutputStream pngOut = new ByteArrayOutputStream();
        BufferedImage img = new BufferedImage(64, 64, BufferedImage.TYPE_INT_RGB);
        ImageIO.write(img, "png", pngOut);
        MockMultipartFile validPng = new MockMultipartFile("file", "photo.png", "image/png", pngOut.toByteArray());

        MvcResult uploadRes = mockMvc.perform(multipart("/api/admin/media")
                        .file(validPng)
                        .param("folder", "gallery")
                        .session(session).with(csrf()))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.contentType").value("image/png"))
                .andExpect(jsonPath("$.width").value(64))
                .andReturn();
        String uploadedPath = objectMapper.readTree(uploadRes.getResponse().getContentAsString()).get("path").asText();
        assertThat(uploadedPath).startsWith("/uploads/gallery/").endsWith(".png");

        MockMultipartFile fakeFile = new MockMultipartFile("file", "malicious.jpg", "image/jpeg", "NOT_AN_IMAGE_SCRIPT".getBytes());
        mockMvc.perform(multipart("/api/admin/media")
                        .file(fakeFile)
                        .param("folder", "gallery")
                        .session(session).with(csrf()))
                .andExpect(status().isBadRequest());

        // 8. Public Contact & Registration + Admin Status Update + Mail Mock Verification
        MvcResult contactRes = mockMvc.perform(post("/api/public/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "fullName":"Sami Ben Salah","phone":"+216 20 111 222",
                                  "email":"sami@example.test","message":"Bonjour, je souhaite visiter la salle demain.",
                                  "consent":true,"lang":"fr","website":""
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("NEW"))
                .andExpect(jsonPath("$.emailNotificationSent").value(true))
                .andReturn();
        long messageId = objectMapper.readTree(contactRes.getResponse().getContentAsString()).get("id").asLong();

        // Honeypot spam rejected
        mockMvc.perform(post("/api/public/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "fullName":"Bot","phone":"+216 20 111 222",
                                  "message":"Spam link message content here","consent":true,"website":"http://spam.example"
                                }
                                """))
                .andExpect(status().isBadRequest());

        MvcResult regRes = mockMvc.perform(post("/api/public/registrations")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "fullName":"Ines Gharbi","phone":"+216 55 333 444","email":"ines@example.test",
                                  "activityId":%d,"membershipPlanId":%d,
                                  "message":"Je souhaite démarrer la semaine prochaine.","consent":true,"lang":"fr","website":""
                                }
                                """.formatted(activityId, planId)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("NEW"))
                .andExpect(jsonPath("$.emailNotificationSent").value(true))
                .andReturn();
        long regId = objectMapper.readTree(regRes.getResponse().getContentAsString()).get("id").asLong();

        // Verify simulated emails were dispatched (2 for contact + 2 for registration)
        verify(mailSender, times(4)).send(any(MimeMessage.class));

        // Dashboard real counts
        MvcResult dashRes = mockMvc.perform(get("/api/admin/dashboard").session(session))
                .andExpect(status().isOk())
                .andReturn();
        JsonNode dash = objectMapper.readTree(dashRes.getResponse().getContentAsString());
        assertThat(dash.get("activeActivities").asLong()).isGreaterThanOrEqualTo(1);
        assertThat(dash.get("activeCoaches").asLong()).isGreaterThanOrEqualTo(1);
        assertThat(dash.get("newMessages").asLong()).isGreaterThanOrEqualTo(1);
        assertThat(dash.get("newRegistrations").asLong()).isGreaterThanOrEqualTo(1);
        assertThat(dash.get("publishedPhotos").asLong()).isEqualTo(27);

        // Admin status updates
        mockMvc.perform(patch("/api/admin/messages/" + messageId + "/status")
                        .session(session).with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"status":"READ"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("READ"));

        mockMvc.perform(patch("/api/admin/registrations/" + regId + "/status")
                        .session(session).with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"status":"CONTACTED"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("CONTACTED"));
    }
}
