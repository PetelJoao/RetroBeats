export function buildWhatsappMessage(items, total) {
  if (!items.length) return '';

  const list = items
    .map((item) => `${item.name} (${item.category})`)
    .join(', ');

  const totalStr = total.toFixed(2).replace('.', ',');

  return `Olá RetroBeats! Quero comprar os beats: ${list}. Total: R$ ${totalStr}.`;
}

export function buildWhatsappUrl(items, total, phone = '5500000000000') {
  const msg = buildWhatsappMessage(items, total);
  if (!msg) return `https://wa.me/${phone}`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
}

