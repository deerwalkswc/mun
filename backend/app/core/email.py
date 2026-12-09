import html
import smtplib
from email.message import EmailMessage
from email.utils import make_msgid
from pathlib import Path

from pydantic import EmailStr

from app.core.config import get_settings

settings = get_settings()
LOGO_PATH = Path(__file__).resolve().parent.parent / "assets" / "mail" / "logo.png"
REGISTRATION_SUBJECT = "DWIT MUN registration received"


def send_mail(to: EmailStr, name: str) -> str:
    message = EmailMessage()
    message_id = make_msgid()
    message["From"] = settings.mail_from
    message["To"] = to
    message["Subject"] = REGISTRATION_SUBJECT
    message["Message-ID"] = message_id
    message.set_content(_plain_body(name))

    logo_cid = make_msgid()
    message.add_alternative(_html_body(name, logo_cid[1:-1]), subtype="html")
    html_part = message.get_payload(1)
    if not isinstance(html_part, EmailMessage):
        raise TypeError("HTML part was not created")
    html_part.add_related(
        LOGO_PATH.read_bytes(),
        maintype="image",
        subtype="png",
        cid=logo_cid,
        filename="logo.png",
    )
    _attach_png(message, settings.payment_qr_prime_path)
    _attach_png(message, settings.payment_qr_second_path)
    _send(message)
    return message_id


def send_payment_confirmation_mail(
    to: EmailStr,
    name: str,
    in_reply_to: str | None = None,
) -> str:
    message = EmailMessage()
    message_id = make_msgid()
    message["From"] = settings.mail_from
    message["To"] = to
    message["Subject"] = f"Re: {REGISTRATION_SUBJECT}"
    message["Message-ID"] = message_id
    if in_reply_to:
        message["In-Reply-To"] = in_reply_to
        message["References"] = in_reply_to

    message.set_content(_payment_plain_body(name))
    logo_cid = make_msgid()
    message.add_alternative(
        _payment_html_body(name, logo_cid[1:-1]), subtype="html"
    )
    html_part = message.get_payload(1)
    if not isinstance(html_part, EmailMessage):
        raise TypeError("HTML part was not created")
    html_part.add_related(
        LOGO_PATH.read_bytes(),
        maintype="image",
        subtype="png",
        cid=logo_cid,
        filename="logo.png",
    )
    _send(message)
    return message_id


def _send(message: EmailMessage) -> None:
    with smtplib.SMTP(
        host=settings.smtp_host, port=settings.smtp_port, timeout=10
    ) as smtp:
        smtp.starttls()
        smtp.login(user=settings.smtp_username, password=settings.smtp_password)
        smtp.send_message(message)


def _attach_png(message: EmailMessage, path: str) -> None:
    qr = Path(path)
    message.add_attachment(
        qr.read_bytes(),
        maintype="image",
        subtype="png",
        filename=qr.name,
    )


def _plain_body(name: str) -> str:
    return f"""Dear {name},

Thank you for registering for DWIT MUN. We have received your form. Your place is not confirmed until the registration fee has been paid and we have matched your payment to this email.

The early-bird fee is 3000 for payments made from December 6 through December 15. After December 15, the fee is 3500.
Two payment QR codes are attached to this email: (Please prefer the Prime Bank QR when possible)

After you pay, reply to this email and attach a screenshot or receipt of the transfer. Include your full name and the email address you registered with. We will confirm your place once the payment is matched.

If you have any questions, reply to this email.

We look forward to seeing you at the conference.

--
Sincerely,
Organizing Committee | Deerwalk MUN
Deerwalk Institute of Technology | Sifal, Kathmandu.
"""


def _html_body(name: str, logo_cid: str) -> str:
    safe_name = html.escape(name)
    return f"""\
<html>
  <body style="font-family: Arial, sans-serif; font-size: 15px; color: #222222; line-height: 1.45;">
    <p>Dear {safe_name},</p>
    <p>Thank you for registering for DWIT MUN. We have received your form. Your place is not confirmed until the registration fee has been paid and we have matched your payment to this email.</p>
    <p>The early-bird fee is 3000 for payments made from December 6 through December 15. After December 15, the fee is 3500.<br>
    Two payment QR codes are attached to this email: (Please prefer the Prime Bank QR when possible)</p>
    <p>After you pay, reply to this email and attach a screenshot or receipt of the transfer. Include your full name and the email address you registered with. We will confirm your place once the payment is matched.</p>
    <p>If you have any questions, reply to this email.</p>
    <p>We look forward to seeing you at the conference.</p>
    <p>Sincerely,</p>
    <p style="margin: 0 0 12px;">
      <img src="cid:{logo_cid}" alt="Deerwalk MUN" width="88" height="80" style="border: 0; display: block;">
    </p>
    <p style="margin: 0; font-weight: 700;">Organizing Committee | Deerwalk MUN</p>
    <p style="margin: 4px 0 0; color: #1a6fbf;">Deerwalk Institute of Technology | Sifal, Kathmandu.</p>
  </body>
</html>
"""


def _payment_plain_body(name: str) -> str:
    return f"""Dear {name},

We have confirmed your payment for DWIT MUN. Your place at the conference is now secured.

If you have any questions, reply to this email.

We look forward to seeing you at the conference.

--
Sincerely,
Organizing Committee | Deerwalk MUN
Deerwalk Institute of Technology | Sifal, Kathmandu.
"""


def _payment_html_body(name: str, logo_cid: str) -> str:
    safe_name = html.escape(name)
    return f"""\
<html>
  <body style="font-family: Arial, sans-serif; font-size: 15px; color: #222222; line-height: 1.45;">
    <p>Dear {safe_name},</p>
    <p>We have confirmed your payment for DWIT MUN. Your place at the conference is now secured.</p>
    <p>If you have any questions, reply to this email.</p>
    <p>We look forward to seeing you at the conference.</p>
    <p>Sincerely,</p>
    <p style="margin: 0 0 12px;">
      <img src="cid:{logo_cid}" alt="Deerwalk MUN" width="88" height="80" style="border: 0; display: block;">
    </p>
    <p style="margin: 0; font-weight: 700;">Organizing Committee | Deerwalk MUN</p>
    <p style="margin: 4px 0 0; color: #1a6fbf;">Deerwalk Institute of Technology | Sifal, Kathmandu.</p>
  </body>
</html>
"""
