// Trasforma un link di YouTube o Vimeo nell'indirizzo del lettore da incorporare.
// Restituisce null se il link non è riconosciuto.
export function videoEmbedUrl(link) {
  if (!link || !URL.canParse(link)) return null;
  const url = new URL(link);
  const host = url.hostname.replace(/^(www|m)\./, '');
  const parts = url.pathname.split('/').filter(Boolean);

  if (host === 'youtu.be' || host === 'youtube.com') {
    let id;
    if (host === 'youtu.be') id = parts[0];
    else if (parts[0] === 'watch') id = url.searchParams.get('v');
    else if (['shorts', 'embed', 'live'].includes(parts[0])) id = parts[1];
    return /^[\w-]{11}$/.test(id ?? '') ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  }

  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const index = parts.findIndex((part) => /^\d+$/.test(part));
    if (index === -1) return null;
    // I video "non in elenco" hanno un codice dopo il numero o nel parametro h
    const hash = url.searchParams.get('h') ?? parts[index + 1];
    const embed = new URL(`https://player.vimeo.com/video/${parts[index]}`);
    if (/^[\da-f]+$/i.test(hash ?? '')) embed.searchParams.set('h', hash);
    embed.searchParams.set('dnt', '1');
    return embed.href;
  }

  return null;
}
