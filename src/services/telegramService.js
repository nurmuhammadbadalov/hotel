// Telegram Bot API sozlamalari
// O'zingizning bot tokeningiz va chat_id ni shu yerga qo'yishingiz mumkin
export const TELEGRAM_BOT_TOKEN = "9219919258:AAFKo8RZStSNJugc4BLukyjpCuNAOjkiTbU";
export const TELEGRAM_CHAT_ID = "8949403409";

/**
 * Mijoz bron qilganda buyurtma ma'lumotlarini to'g'ridan-to'g'ri
 * Telegram Bot API orqali belgilangan chat/kanalga yuboradi.
 */
export async function sendBookingToTelegram(booking) {
  const text = [
    "🏨 <b>YANGI BRON — OSIYO HOTEL</b>",
    "━━━━━━━━━━━━━━━━━━━━",
    `🆔 <b>Buyurtma ID:</b> ${booking.id}`,
    `👤 <b>Mijoz ismi:</b> ${booking.customerName}`,
    `📞 <b>Telefon:</b> ${booking.phone}`,
    `🛏 <b>Xona:</b> ${booking.roomName}`,
    `📍 <b>Filial:</b> ${booking.branch}`,
    `🌙 <b>Kunlar soni:</b> ${booking.days} kun`,
    `💰 <b>Jami summa:</b> $${booking.totalPrice}`,
    `🕒 <b>Vaqt:</b> ${booking.createdAt}`,
    "━━━━━━━━━━━━━━━━━━━━",
    "✅ <i>Holat: Kutilmoqda (Admin panelda tasdiqlash mumkin)</i>",
  ].join("\n");

  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text,
        parse_mode: "HTML",
      }),
    });

    const data = await response.json();
    if (!response.ok || !data.ok) {
      return {
        ok: false,
        error: data.description || "Telegram API xatosi",
      };
    }
    return { ok: true, data };
  } catch (err) {
    return {
      ok: false,
      error: err.message || "Tarmoq xatosi",
    };
  }
}

export async function sendConciergeMessageToTelegram(name, phone, message) {
  const text = [
    "💬 <b>VIP CONCIERGE SAVOL — OSIYO HOTEL</b>",
    "━━━━━━━━━━━━━━━━━━━━",
    `👤 <b>Ism:</b> ${name}`,
    `📞 <b>Telefon:</b> ${phone}`,
    `📝 <b>Xabar:</b> ${message}`,
  ].join("\n");

  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text,
        parse_mode: "HTML",
      }),
    });
    const data = await res.json();
    return { ok: Boolean(res.ok && data.ok) };
  } catch {
    return { ok: false };
  }
}
