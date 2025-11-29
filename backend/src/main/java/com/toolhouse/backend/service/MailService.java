package com.toolhouse.backend.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

import java.nio.charset.StandardCharsets;
import java.time.Year;

@Service
@RequiredArgsConstructor
public class MailService {

    private final JavaMailSender mailSender;
    private final TemplateEngine templateEngine;

    @Value("${app.frontend.url}")
    private String frontendUrl; // http://localhost:4200

    public void sendVerificationEmail(String to, String token) {
        String subject = "Verifica tu cuenta";

        // Enlace hacia el FRONT (no al backend)
        String link = frontendUrl + "/verify-email?token=" + token;

        Context context = new Context();
        context.setVariable("title", "Verificación de Cuenta");
        context.setVariable("message", "Bienvenido a Toolhouse! Haz clic en el botón para activar tu cuenta.");
        context.setVariable("actionLink", link);
        context.setVariable("actionText", "Verificar Cuenta");
        context.setVariable("year", Year.now().getValue());

        String htmlContent = templateEngine.process("verification-email", context);

        sendHtmlEmail(to, subject, htmlContent);
    }

    public void sendResetPasswordEmail(String to, String token) {
        String subject = "Recuperación de Contraseña";

        // Enlace hacia el FRONT (donde está el form de reset)
        String link = frontendUrl + "/reset-password?token=" + token;

        Context context = new Context();
        context.setVariable("title", "Restablece tu contraseña");
        context.setVariable("message", "Haz clic en el botón para elegir una nueva contraseña.");
        context.setVariable("actionLink", link);
        context.setVariable("actionText", "Restablecer Contraseña");
        context.setVariable("year", Year.now().getValue());

        String htmlContent = templateEngine.process("reset-password-email", context);

        sendHtmlEmail(to, subject, htmlContent);
    }

    private void sendHtmlEmail(String to, String subject, String htmlContent) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(
                    message,
                    MimeMessageHelper.MULTIPART_MODE_MIXED_RELATED,
                    StandardCharsets.UTF_8.name()
            );

            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(htmlContent, true); // true = HTML

            mailSender.send(message);
        } catch (MessagingException e) {
            throw new RuntimeException("Error al enviar correo: " + e.getMessage(), e);
        }
    }
}
