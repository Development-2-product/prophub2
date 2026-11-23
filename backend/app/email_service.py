import smtplib
from email.message import EmailMessage

from .config import settings


def send_employee_credentials(*, recipient: str, full_name: str, employee_id: str, temporary_password: str, work_location: str | None) -> None:
    if not settings.smtp_sender_email:
        raise RuntimeError('SMTP_SENDER_EMAIL is required in backend/.env.')
    if not settings.smtp_host or not settings.smtp_port:
        raise RuntimeError('SMTP_HOST and SMTP_PORT are required in backend/.env.')
    if settings.smtp_require_auth and (not settings.smtp_username or not settings.smtp_password):
        raise RuntimeError('SMTP_USERNAME and SMTP_PASSWORD are required when SMTP_REQUIRE_AUTH=true.')

    message = EmailMessage()
    message['Subject'] = 'Your PropHub employee account'
    message['From'] = settings.smtp_sender_email
    message['To'] = recipient
    message.set_content(
        f"Hello {full_name},\n\n"
        f"Your PropHub employee account has been created.\n\n"
        f"Employee ID: {employee_id}\n"
        f"Login email: {recipient}\n"
        f"Temporary password: {temporary_password}\n"
        f"Work location: {work_location or 'To be assigned'}\n\n"
        f"Please sign in and change your password immediately.\n\n"
        f"PropHub Administration"
    )

    # Gmail displays App Passwords in groups separated by spaces. Removing
    # those copy/paste spaces keeps authentication compatible with Gmail while
    # leaving other SMTP password characters unchanged.
    smtp_password = settings.smtp_password.replace(' ', '')
    try:
        with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=20) as smtp:
            if settings.smtp_use_tls:
                smtp.starttls()
            if settings.smtp_username and smtp_password:
                smtp.login(settings.smtp_username, smtp_password)
            smtp.send_message(message)
    except smtplib.SMTPServerDisconnected as exc:
        raise RuntimeError(
            'SMTP server closed the connection during authentication. Verify the SMTP username, '
            'App Password, host, port, and TLS settings.'
        ) from exc
    except smtplib.SMTPAuthenticationError as exc:
        raise RuntimeError(
            'SMTP authentication failed. Use a valid SMTP/App Password and confirm SMTP_USERNAME.'
        ) from exc
