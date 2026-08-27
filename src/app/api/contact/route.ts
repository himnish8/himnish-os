import { NextRequest, NextResponse } from 'next/server';

// ----------------------------------------------------
// IN-MEMORY RATE LIMITER (5 requests / 10 mins per IP)
// ----------------------------------------------------
interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const rateLimitMap = new Map<string, RateLimitRecord>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  // Clean old entries periodically
  if (rateLimitMap.size > 1000) {
    for (const [key, val] of rateLimitMap.entries()) {
      if (val.resetAt < now) rateLimitMap.delete(key);
    }
  }

  if (!record || record.resetAt < now) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }

  record.count += 1;
  return true;
}

function maskEmail(email: string): string {
  const parts = email.split('@');
  if (parts.length !== 2) return '***';
  const name = parts[0];
  const maskedName = name.length > 2 ? `${name[0]}***${name[name.length - 1]}` : '***';
  return `${maskedName}@${parts[1]}`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ----------------------------------------------------
// CONTACT HANDLER
// ----------------------------------------------------
export async function POST(req: NextRequest) {
  const requestId = Math.random().toString(36).substring(2, 9);
  const clientIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 
                   req.headers.get('x-real-ip') || 
                   '127.0.0.1';

  try {
    // 0. Content-Type and Payload Size Check
    const contentType = req.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return NextResponse.json(
        { success: false, error: 'Invalid content type. Expected application/json.' },
        { status: 415 }
      );
    }

    const contentLength = parseInt(req.headers.get('content-length') || '0', 10);
    if (contentLength > 10240) {
      return NextResponse.json(
        { success: false, error: 'Payload too large. Maximum message size is 10 KB.' },
        { status: 413 }
      );
    }

    // 1. Rate Limiting Check
    if (!checkRateLimit(clientIp)) {
      console.warn(`[API/CONTACT] [Req:${requestId}] Rate limit exceeded for IP.`);
      return NextResponse.json(
        { 
          success: false, 
          error: 'Too many messages sent. Please wait a few minutes or email directly at walihimnish@gmail.com.' 
        }, 
        { status: 429 }
      );
    }

    const body = await req.json();
    const { name, email, subject, message, hp_company_field } = body;

    // 2. Honeypot Bot Trap Check
    if (hp_company_field && typeof hp_company_field === 'string' && hp_company_field.trim().length > 0) {
      console.info(`[API/CONTACT] [Req:${requestId}] Honeypot triggered. Silent rejection.`);
      return NextResponse.json({
        success: true,
        message: 'Your message has been received.',
      });
    }

    // 3. Strict Input Bounds & Validation
    if (!name || typeof name !== 'string' || name.trim().length === 0 || name.trim().length > 80) {
      return NextResponse.json({ success: false, error: 'A valid name (under 80 characters) is required.' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== 'string' || !emailRegex.test(email.trim()) || email.trim().length > 120) {
      return NextResponse.json({ success: false, error: 'A valid email address (under 120 characters) is required.' }, { status: 400 });
    }

    if (!message || typeof message !== 'string' || message.trim().length < 10 || message.trim().length > 2000) {
      return NextResponse.json({ success: false, error: 'Message must be between 10 and 2000 characters.' }, { status: 400 });
    }

    const sanitizedData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: (subject || 'General Inquiry').trim().slice(0, 120),
      message: message.trim(),
      receivedAtUtc: new Date().toISOString(),
    };

    const recipientEmail = process.env.RECIPIENT_EMAIL || 'walihimnish@gmail.com';
    let isDelivered = false;
    let deliveryProvider = '';

    // 4. Provider 1: FormSubmit Delivery
    const siteOrigin = req.headers.get('origin') || process.env.NEXT_PUBLIC_SITE_URL || 'https://himnish-os.vercel.app';
    try {
      const fsResponse = await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Origin': siteOrigin,
          'Referer': `${siteOrigin}/contact`,
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) HIMNISH-OS/1.0',
        },
        body: JSON.stringify({
          _subject: `[Portfolio Inquiry] ${sanitizedData.subject} - from ${sanitizedData.name}`,
          _replyto: sanitizedData.email,
          Name: sanitizedData.name,
          Email: sanitizedData.email,
          Topic: sanitizedData.subject,
          Message: sanitizedData.message,
          Timestamp: sanitizedData.receivedAtUtc,
          _captcha: 'false',
          _template: 'table',
        }),
      });

      const fsData = await fsResponse.json().catch(() => null);

      if (fsResponse.ok && fsData && (fsData.success === 'true' || fsData.success === true)) {
        isDelivered = true;
        deliveryProvider = 'FormSubmit';
      } else {
        console.warn(
          `[API/CONTACT] [Req:${requestId}] FormSubmit response:`,
          fsData ? fsData.message || JSON.stringify(fsData) : `Status ${fsResponse.status}`
        );
      }
    } catch (fsErr) {
      console.warn(`[API/CONTACT] [Req:${requestId}] FormSubmit connection notice:`, fsErr instanceof Error ? fsErr.message : 'Error');
    }

    // 5. Provider 2: Resend API Dispatch (if configured)
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      try {
        const resendRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'Portfolio Contact <onboarding@resend.dev>',
            to: [recipientEmail],
            reply_to: sanitizedData.email,
            subject: `[Portfolio Inquiry] ${sanitizedData.subject} - from ${sanitizedData.name}`,
            text: `From: ${sanitizedData.name} <${sanitizedData.email}>\nTopic: ${sanitizedData.subject}\n\nMessage:\n${sanitizedData.message}\n\nTimestamp: ${sanitizedData.receivedAtUtc}`,
          }),
        });

        if (resendRes.ok) {
          isDelivered = true;
          deliveryProvider = deliveryProvider ? `${deliveryProvider} + Resend` : 'Resend';
        }
      } catch (resendErr) {
        console.warn(`[API/CONTACT] [Req:${requestId}] Resend dispatch notice:`, resendErr instanceof Error ? resendErr.message : 'Error');
      }
    }

    // 6. Output Minimal Privacy-Conscious Audit Log (Never log complete message text)
    console.log(`[API/CONTACT] [Req:${requestId}] Inquiry [${sanitizedData.subject}] from ${maskEmail(sanitizedData.email)} -> Delivered: ${isDelivered ? `YES (${deliveryProvider})` : 'FAILED'}`);

    // 7. Verify Actual Delivery
    if (!isDelivered) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Automated delivery is temporarily unavailable. Please email Himnish directly at walihimnish@gmail.com.' 
        }, 
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Your message has been delivered directly to Himnish Wali.',
      timestamp: sanitizedData.receivedAtUtc,
    });
  } catch (error) {
    console.error(`[API/CONTACT] [Req:${requestId}] Processing exception:`, error instanceof Error ? error.message : 'Unknown error');
    return NextResponse.json(
      { 
        success: false, 
        error: 'An internal error occurred. Please contact directly via walihimnish@gmail.com.' 
      }, 
      { status: 500 }
    );
  }
}
