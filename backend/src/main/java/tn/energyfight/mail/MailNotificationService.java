package tn.energyfight.mail;

import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.web.util.HtmlUtils;
import tn.energyfight.config.AppProperties;
import tn.energyfight.settings.GymSettings;

@Service
public class MailNotificationService {

    private static final Logger log = LoggerFactory.getLogger(MailNotificationService.class);

    private final JavaMailSender mailSender;
    private final AppProperties properties;

    public MailNotificationService(JavaMailSender mailSender, AppProperties properties) {
        this.mailSender = mailSender;
        this.properties = properties;
    }

    public boolean notifyContact(
            GymSettings settings,
            String fullName,
            String phone,
            String visitorEmail,
            String message,
            String lang
    ) {
        if (!properties.mail().enabled()) {
            log.debug("SMTP disabled (MAIL_ENABLED=false); skipping contact notification emails");
            return false;
        }

        boolean ownerSent = false;
        String ownerEmail = settings.getContactEmail();
        if (ownerEmail != null && !ownerEmail.isBlank()) {
            String subject = "[ENERGY FIGHT] Nouveau message de contact — " + fullName;
            String html = buildOwnerEmail(
                    "Nouveau message de contact",
                    fullName, phone, visitorEmail, null, null, message
            );
            ownerSent = sendHtml(ownerEmail, subject, html);
        }

        if (visitorEmail != null && !visitorEmail.isBlank()) {
            String normalizedLang = normalizeLang(lang);
            sendHtml(
                    visitorEmail,
                    confirmationSubject(normalizedLang, false),
                    buildVisitorConfirmation(normalizedLang, fullName, false)
            );
        }

        return ownerSent;
    }

    public boolean notifyRegistration(
            GymSettings settings,
            String fullName,
            String phone,
            String visitorEmail,
            String activityName,
            String planName,
            String message,
            String lang
    ) {
        if (!properties.mail().enabled()) {
            log.debug("SMTP disabled (MAIL_ENABLED=false); skipping registration notification emails");
            return false;
        }

        boolean ownerSent = false;
        String ownerEmail = settings.getContactEmail();
        if (ownerEmail != null && !ownerEmail.isBlank()) {
            String subject = "[ENERGY FIGHT] Nouvelle préinscription — " + fullName;
            String html = buildOwnerEmail(
                    "Nouvelle demande de préinscription",
                    fullName, phone, visitorEmail, activityName, planName, message
            );
            ownerSent = sendHtml(ownerEmail, subject, html);
        }

        if (visitorEmail != null && !visitorEmail.isBlank()) {
            String normalizedLang = normalizeLang(lang);
            sendHtml(
                    visitorEmail,
                    confirmationSubject(normalizedLang, true),
                    buildVisitorConfirmation(normalizedLang, fullName, true)
            );
        }

        return ownerSent;
    }

    private boolean sendHtml(String to, String subject, String htmlBody) {
        try {
            MimeMessage mime = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mime, "UTF-8");
            helper.setFrom(properties.mail().from());
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(htmlBody, true);
            mailSender.send(mime);
            return true;
        } catch (Exception ex) {
            log.warn("Failed to send email to {}: {}", to, ex.getMessage());
            return false;
        }
    }

    private static String normalizeLang(String lang) {
        if (lang == null) return "fr";
        String l = lang.trim().toLowerCase();
        if (l.startsWith("ar")) return "ar";
        if (l.startsWith("en")) return "en";
        return "fr";
    }

    private static String confirmationSubject(String lang, boolean registration) {
        return switch (lang) {
            case "ar" -> registration
                    ? "ENERGY FIGHT — تم استلام طلب التسجيل الأولي"
                    : "ENERGY FIGHT — تم استلام رسالتك";
            case "en" -> registration
                    ? "ENERGY FIGHT — Pre-registration Request Received"
                    : "ENERGY FIGHT — Message Received";
            default -> registration
                    ? "ENERGY FIGHT — Confirmation de votre demande de préinscription"
                    : "ENERGY FIGHT — Confirmation de réception de votre message";
        };
    }

    private static String buildOwnerEmail(
            String title,
            String fullName,
            String phone,
            String email,
            String activityName,
            String planName,
            String message
    ) {
        StringBuilder rows = new StringBuilder();
        rows.append(row("Nom complet", fullName));
        rows.append(row("Téléphone", phone));
        if (email != null && !email.isBlank()) rows.append(row("E-mail", email));
        if (activityName != null && !activityName.isBlank()) rows.append(row("Activité souhaitée", activityName));
        if (planName != null && !planName.isBlank()) rows.append(row("Abonnement souhaité", planName));
        if (message != null && !message.isBlank()) rows.append(row("Message", message));

        return """
                <div style="font-family:Inter,Arial,sans-serif;background:#09090B;color:#FFFFFF;padding:28px;border-radius:8px;max-width:600px;margin:0 auto;">
                  <div style="border-bottom:2px solid #E50914;padding-bottom:14px;margin-bottom:20px;">
                    <strong style="font-size:20px;letter-spacing:2px;">ENERGY <span style="color:#E50914;">FIGHT</span></strong>
                    <div style="font-size:12px;color:#A1A1AA;margin-top:4px;">El Mourouj 6, Tunisie</div>
                  </div>
                  <h2 style="margin:0 0 16px;font-size:18px;color:#FFFFFF;">%s</h2>
                  <table style="width:100%%;border-collapse:collapse;font-size:14px;">%s</table>
                  <p style="margin-top:24px;font-size:12px;color:#A1A1AA;">Consultez votre espace d'administration pour traiter cette demande.</p>
                </div>
                """.formatted(HtmlUtils.htmlEscape(title), rows);
    }

    private static String row(String label, String value) {
        return "<tr><td style=\"padding:8px 0;color:#A1A1AA;width:160px;vertical-align:top;\">"
                + HtmlUtils.htmlEscape(label)
                + "</td><td style=\"padding:8px 0;color:#FFFFFF;font-weight:600;\">"
                + HtmlUtils.htmlEscape(value)
                + "</td></tr>";
    }

    private static String buildVisitorConfirmation(String lang, String fullName, boolean registration) {
        String dir = "ar".equals(lang) ? "rtl" : "ltr";
        String safeName = HtmlUtils.htmlEscape(fullName);
        String body = switch (lang) {
            case "ar" -> registration
                    ? "مرحباً " + safeName + "،<br><br>لقد تم تسجيل طلب التسجيل الأولي الخاص بك في نادي <strong>ENERGY FIGHT</strong> (المروج 6). سيتواصل معك فريقنا قريباً لتأكيد التفاصيل. يُرجى ملاحظة أن هذا الطلب لا يمثل اشتراكاً مدفوعاً أو مفعّلاً بعد."
                    : "مرحباً " + safeName + "،<br><br>شكراً لتواصلك مع <strong>ENERGY FIGHT</strong> (المروج 6). لقد استلمنا رسالتك وسنرد عليك في أقرب وقت.";
            case "en" -> registration
                    ? "Hello " + safeName + ",<br><br>We have received your pre-registration request for <strong>ENERGY FIGHT</strong> (El Mourouj 6). Our team will contact you shortly. Please note this pre-registration is not a confirmed or paid membership yet."
                    : "Hello " + safeName + ",<br><br>Thank you for contacting <strong>ENERGY FIGHT</strong> (El Mourouj 6). We received your message and will get back to you shortly.";
            default -> registration
                    ? "Bonjour " + safeName + ",<br><br>Nous avons bien enregistré votre demande de préinscription chez <strong>ENERGY FIGHT</strong> (El Mourouj 6). Notre équipe vous contactera prochainement. Cette demande ne constitue pas encore un abonnement validé ou payé."
                    : "Bonjour " + safeName + ",<br><br>Merci d'avoir contacté <strong>ENERGY FIGHT</strong> (El Mourouj 6). Votre message a bien été reçu et notre équipe vous répondra rapidement.";
        };

        return """
                <div dir="%s" style="font-family:Inter,Arial,sans-serif;background:#09090B;color:#FFFFFF;padding:28px;border-radius:8px;max-width:600px;margin:0 auto;">
                  <div style="border-bottom:2px solid #E50914;padding-bottom:14px;margin-bottom:20px;">
                    <strong style="font-size:20px;letter-spacing:2px;">ENERGY <span style="color:#E50914;">FIGHT</span></strong>
                  </div>
                  <p style="font-size:15px;line-height:1.7;color:#E4E4E7;">%s</p>
                  <p style="margin-top:24px;font-size:12px;color:#A1A1AA;">ENERGY FIGHT — El Mourouj 6, Ben Arous, Tunisie</p>
                </div>
                """.formatted(dir, body);
    }
}
