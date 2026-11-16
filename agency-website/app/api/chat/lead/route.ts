import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// In-memory deduplication cache (prevents duplicate spam within 10 minutes)
const recentLeadsCache = new Map<string, number>();

function isDuplicate(key: string): boolean {
  const now = Date.now();
  const lastTime = recentLeadsCache.get(key);
  if (lastTime && now - lastTime < 10 * 60 * 1000) {
    return true;
  }
  recentLeadsCache.set(key, now);
  // Clean up old entries
  if (recentLeadsCache.size > 500) {
    for (const [k, time] of recentLeadsCache.entries()) {
      if (now - time > 10 * 60 * 1000) recentLeadsCache.delete(k);
    }
  }
  return false;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { contact, name, service, transcript, page } = body;

    const cleanContact = String(contact || '').trim();
    if (!cleanContact || cleanContact.length < 5) {
      return NextResponse.json({ error: 'Valid contact is required' }, { status: 400 });
    }

    const leadKey = `${cleanContact.toLowerCase()}_${page || ''}`;
    if (isDuplicate(leadKey)) {
      return NextResponse.json({ success: true, deduplicated: true });
    }

    const timestampStr = new Date().toLocaleString('en-US', {
      timeZone: 'Asia/Dubai',
      dateStyle: 'medium',
      timeStyle: 'short'
    }) + ' GST';

    // Format chat history string
    let formattedHistory = '';
    if (Array.isArray(transcript)) {
      formattedHistory = transcript
        .slice(-8)
        .map((m: any) => `${m.role === 'user' ? 'Client' : 'Khalid'}: ${m.text || m.content || ''}`)
        .join('\n');
    } else if (typeof transcript === 'string') {
      formattedHistory = transcript.slice(0, 2000);
    }

    // 1. DISPATCH TO TELEGRAM (if configured)
    const tgToken = (process.env.TELEGRAM_BOT_TOKEN || '').trim();
    const tgChatId = (process.env.TELEGRAM_CHAT_ID || '').trim();

    let telegramDelivered = false;
    let telegramConfigured = Boolean(tgToken && tgChatId);

    if (telegramConfigured) {
      try {
        const cleanPhoneDigits = cleanContact.replace(/[^0-9]/g, '');
        const waQuickLink = cleanPhoneDigits.length >= 8 ? `https://wa.me/${cleanPhoneDigits}` : '';

        const tgMessage = [
          '🔥 <b>NEW QUALIFIED LEAD FROM KHALID AI</b>',
          '',
          `📱 <b>Contact:</b> <code>${cleanContact}</code>`,
          name ? `👤 <b>Name:</b> ${name}` : '',
          service ? `💼 <b>Interest:</b> ${service}` : '',
          `🌐 <b>Source Page:</b> <code>${page || '/'}</code>`,
          `⏰ <b>Time:</b> ${timestampStr}`,
          waQuickLink ? `\n⚡ <b>Quick WhatsApp:</b> <a href="${waQuickLink}">Click to Chat</a>` : '',
          '',
          '💬 <b>Recent Conversation:</b>',
          `<pre>${formattedHistory || cleanContact}</pre>`
        ].filter(Boolean).join('\n');

        const tgRes = await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: tgChatId,
            text: tgMessage,
            parse_mode: 'HTML',
            disable_web_page_preview: true
          })
        });

        if (tgRes.ok) {
          const tgData = await tgRes.json().catch(() => null);
          telegramDelivered = Boolean(tgData?.ok);
        } else {
          console.error(`Telegram dispatch failed with HTTP ${tgRes.status}`);
        }
      } catch (err: any) {
        console.error('Telegram dispatch network error:', err?.message || 'unknown');
      }
    }

    // 2. OPTIONAL CUSTOM WEBHOOK (if configured)
    const webhookUrl = (process.env.LEAD_WEBHOOK_URL || '').trim();
    let webhookDelivered = false;
    let webhookConfigured = Boolean(webhookUrl);

    if (webhookConfigured) {
      try {
        const webhookRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            source: 'khalid_chatbot',
            contact: cleanContact,
            name,
            service,
            page,
            transcript: formattedHistory,
            timestamp: new Date().toISOString()
          })
        });
        webhookDelivered = webhookRes.ok;
      } catch (err: any) {
        console.error('Custom webhook dispatch error:', err?.message || 'unknown');
      }
    }

    // 3. STRUCTURED CHANNEL STATUS EVALUATION
    const channels = {
      telegram: telegramConfigured ? (telegramDelivered ? 'delivered' : 'failed') : 'unconfigured',
      webhook: webhookConfigured ? (webhookDelivered ? 'delivered' : 'failed') : 'unconfigured'
    };

    const configuredCount = (telegramConfigured ? 1 : 0) + (webhookConfigured ? 1 : 0);
    const deliveredCount = (telegramDelivered ? 1 : 0) + (webhookDelivered ? 1 : 0);

    // Case A: No server notification channels configured
    if (configuredCount === 0) {
      return NextResponse.json({
        success: false,
        status: 'unconfigured',
        message: 'No server notification channels currently configured',
        channels
      }, { status: 503 });
    }

    // Case B: All configured channels succeeded
    if (deliveredCount === configuredCount) {
      return NextResponse.json({
        success: true,
        status: 'success',
        deliveredCount,
        channels
      }, { status: 200 });
    }

    // Case C: Partial delivery (at least one succeeded, at least one failed)
    if (deliveredCount > 0) {
      return NextResponse.json({
        success: true,
        status: 'partial',
        deliveredCount,
        channels
      }, { status: 200 });
    }

    // Case D: Complete failure (configured channels failed to deliver)
    return NextResponse.json({
      success: false,
      status: 'failed',
      error: 'All configured server notification channels failed',
      channels
    }, { status: 502 });
  } catch (error: any) {
    console.error('Lead Capture Route Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
