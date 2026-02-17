export const parseInterpretation = (text) => {
  if (!text) return { summary: '', symbols: [], advice: '' };

  // AI'dan gelen metni başlıklarına göre bölmeye çalışalım
  const sections = {
    summary: text.split('Öne Çıkan Semboller')[0]?.replace('Genel Yorum:', '').replace(/\*/g, '').trim(),
    symbols: text.split('Öne Çıkan Semboller')[1]?.split('Tavsiye')[0]?.replace(/:/g, '').trim(),
    advice: text.split('Tavsiye')[1]?.replace(/:/g, '').replace(/\*/g, '').trim()
  };

  return sections;
};

export const cleanAndParse = (text) => {
  if (!text || typeof text !== 'string') return [];

  // Markdown temizliği
  const cleanText = text
    .replace(/###/g, '')
    .replace(/\*\*/g, '')
    .replace(/#/g, '');

  const paragraphs = cleanText.split('\n').filter(p => p.trim() !== '');

  return paragraphs.map(para => {
    let icon = "• ";
    const p = para.trim();
    
    // İslami anahtar kelimelere göre ikon atama
    if (p.includes("Rahmânî")) icon = "🌙 ";
    else if (p.includes("Hayır") || p.includes("müjde")) icon = "✨ ";
    else if (p.includes("Şer") || p.includes("Uyarı")) icon = "⚠️ ";
    else if (p.includes("Allah bilir")) icon = "☝️ ";
    else if (/^\d+\./.test(p)) icon = "📜 "; // Rakamla başlıyorsa parşömen ikonu
    
    return { text: p, icon: icon };
  });
};