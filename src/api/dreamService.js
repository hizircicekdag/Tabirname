import { supabase } from './supabaseClient';

const GEMINI_API_KEY = "AIzaSyABs4Ucyg127E7aMnGX3c4tgJADr2-aXtg"; 
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${GEMINI_API_KEY}`;

export const interpretAndSaveDream = async (userId, dreamContent, mood, selectedStyle) => {
  try {
    // Kapsam hatasını (ReferenceError) önlemek için üslup tanımlarını buraya aldık
    const stylePrompts = {
      'Sade': 'Herkesin anlayabileceği, güncel ve sade bir dil kullan.',
      'Klasik': 'Osmanlı tabir geleneğine uygun, ağırbaşlı ve klasik bir üslup kullan.',
      'Tasavvufi': 'Rüyanın manevi derinliklerine, nefis mertebelerine ve tasavvufi sembollere odaklan.',
      'Kısa': 'Lafı uzatmadan, doğrudan sembollerin anlamını ve sonucu belirt.'
    };

    const styleInstruction = stylePrompts[selectedStyle] || stylePrompts['Klasik'];

    const prompt = `
Aşağıda anlatacağım rüyayı, klasik İslam rüya tabiri geleneğine uygun şekilde yorumla. 
Yorumunu Kur’an, hadis ve klasik rüya tabiri âlimlerinin yöntemlerine dayandır; ancak yorum içinde kaynak adı, âlim ismi veya eser ismi belirtme.

Yorum yaparken şu kurallara kesinlikle uy:
1. Sembolleri tek tek açıklama; doğal ve bütüncül bir anlatım kullan.
2. “Şu âlime göre böyle” gibi ifadeler kullanma.
3. Teknik sınıflandırma yapma (rahmânî, nefsânî vb. gibi kategorileri açıkça yazma).
4. Kesin hüküm verme; ihtimalli ve dengeli bir dil kullan.
5. Yorumu genele hitap edecek şekilde yap; kişiye özel varsayım üretme.
6. Olumlu ve uyarıcı yönleri birlikte, ölçülü biçimde ele al.
7. Korkutucu veya kesin kader bildirir ifadeler kullanma.
8. Yorum sonunda kısa ve dengeli bir genel değerlendirme yap.

ÜSLUP TALİMATI: ${styleInstruction}

Rüya Sahibi Ruh Hali: ${mood}
Rüya İçeriği: "${dreamContent}"
    `;

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    const resultJson = await response.json();
    const interpretation = resultJson?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!interpretation) return null;

    // Supabase'e Kayıt
    const { data, error } = await supabase
      .from('dreams')
      .insert([{ 
          user_id: userId, 
          content: dreamContent, 
          interpretation: interpretation, 
          mood: mood 
      }])
      .select();

    if (error) throw error;
    return data[0];

  } catch (error) {
    console.error("Tabir Hatası:", error);
    return null;
  }
};

export const deleteDream = async (dreamId) => {
  try {
    const { error } = await supabase
      .from('dreams')
      .delete()
      .eq('id', dreamId);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error("Silme Hatası:", error.message);
    return false;
  }
};