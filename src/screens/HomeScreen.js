import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { supabase } from '../api/supabaseClient';
import { interpretAndSaveDream, deleteDream } from '../api/dreamService';

export default function HomeScreen({ navigation }) {
  const [dreamText, setDreamText] = useState('');
  const [dreams, setDreams] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [selectedStyle, setSelectedStyle] = useState('Klasik'); // Üslup state'i

  const stylesOptions = [
    { id: 'Sade', label: '🔹 Sade' },
    { id: 'Klasik', label: '📜 Klasik' },
    { id: 'Tasavvufi', label: '✨ Tasavvufî' },
    { id: 'Kısa', label: '⚡ Kısa & Net' }
  ];

  useEffect(() => {
    fetchDreams();
  }, []);

  async function fetchDreams() {
    const { data: { user } } = await supabase.auth.getUser();
    const { data, error } = await supabase
      .from('dreams')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) console.log('Hata:', error);
    else setDreams(data);
    setFetching(false);
  }

  async function handleInterpret() {
    if (!dreamText.trim()) return Alert.alert("Uyarı", "Lütfen rüyanızı yazın.");
    
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    


    if (result) {
      setDreamText('');
      setDreams([result, ...dreams]);
      Alert.alert("Başarılı", "Rüyanız seçtiğiniz üslup ile tabir edildi!");
    } else {
      Alert.alert("Hata", "Tabir işlemi sırasında bir sorun oluştu.");
    }
    setLoading(false);
  }

  const handleDelete = (dreamId) => {
    Alert.alert(
      "Rüyayı Sil",
      "Bu rüyayı kalıcı olarak silmek istediğine emin misin?",
      [
        { text: "Vazgeç", style: "cancel" },
        { 
          text: "Sil", 
          style: "destructive", 
          onPress: async () => {
            const success = await deleteDream(dreamId);
            if (success) {
              setDreams(dreams.filter(d => d.id !== dreamId));
            } else {
              Alert.alert("Hata", "Silme işlemi başarısız oldu.");
            }
          } 
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🌙 Rüya Günlüğüm</Text>

      {/* Rüya Giriş Alanı */}
      <View style={styles.inputCard}>
        <TextInput
          placeholder="Dün gece ne gördün?.."
          multiline
          value={dreamText}
          onChangeText={setDreamText}
          style={styles.textArea}
          placeholderTextColor="#95a5a6"
        />
        
        {/* Üslup Seçim Alanı */}
        <Text style={styles.styleLabel}>Tabir Üslubu Seçin:</Text>
        <View style={styles.styleContainer}>
          {stylesOptions.map((opt) => (
            <TouchableOpacity 
              key={opt.id} 
              style={[styles.styleBtn, selectedStyle === opt.id && styles.activeStyleBtn]}
              onPress={() => setSelectedStyle(opt.id)}
            >
              <Text style={[styles.styleBtnText, selectedStyle === opt.id && styles.activeStyleBtnText]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity 
          style={styles.button} 
          onPress={handleInterpret}
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Tabir Et & Kaydet</Text>}
        </TouchableOpacity>
      </View>

      <Text style={styles.subHeader}>Geçmiş Rüyalar</Text>

      {fetching ? (
        <ActivityIndicator size="large" color="#7D1A38" />
      ) : (
        <FlatList
          data={dreams}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.dreamCardContainer}>
              <TouchableOpacity 
                style={styles.dreamCard}
                onPress={() => navigation.navigate('DreamDetail', { dream: item })}
              >
                <Text style={styles.dreamDate}>{new Date(item.created_at).toLocaleDateString('tr-TR')}</Text>
                <Text numberOfLines={2} style={styles.dreamPreview}>{item.content}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.deleteIconButton} 
                onPress={() => handleDelete(item.id)}
              >
                <Text style={{color: '#ff7675', fontSize: 12, fontWeight: 'bold'}}>Sil</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
      
      <TouchableOpacity 
        style={styles.logoutBtn} 
        onPress={() => supabase.auth.signOut()}
      >
        <Text style={{color: '#7D1A38', opacity: 0.5}}>Güvenli Çıkış Yap</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F3DBBE', paddingTop: 60 },
  header: { fontSize: 26, fontWeight: 'bold', color: '#7D1A38', marginBottom: 20 },
  subHeader: { fontSize: 18, fontWeight: 'bold', color: '#7D1A38', marginVertical: 15 },
  inputCard: { backgroundColor: '#fff', padding: 15, borderRadius: 15, elevation: 3, marginBottom: 10 },
  textArea: { minHeight: 80, textAlignVertical: 'top', fontSize: 16, marginBottom: 10, color: '#2d3436' },
  
  // Üslup Seçici Stilleri
  styleLabel: { fontSize: 12, fontWeight: 'bold', color: '#7D1A38', marginBottom: 8, opacity: 0.8 },
  styleContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 15 },
  styleBtn: { 
    backgroundColor: '#f8f9fa', 
    paddingVertical: 8, 
    paddingHorizontal: 10, 
    borderRadius: 10, 
    borderWidth: 1, 
    borderColor: '#7D1A38', 
    width: '48%', 
    marginBottom: 8,
    alignItems: 'center'
  },
  activeStyleBtn: { backgroundColor: '#7D1A38' },
  styleBtnText: { color: '#7D1A38', fontSize: 12, fontWeight: 'bold' },
  activeStyleBtnText: { color: '#F3DBBE' },

  button: { backgroundColor: '#7D1A38', padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#F3DBBE', fontWeight: 'bold' },
  
  dreamCardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 10,
    paddingRight: 10,
    elevation: 2,
    borderLeftWidth: 6,
    borderLeftColor: '#7D1A38'
  },
  dreamCard: { flex: 1, padding: 15 },
  dreamDate: { fontSize: 11, color: '#7D1A38', opacity: 0.5, marginBottom: 5 },
  dreamPreview: { fontSize: 14, color: '#2d3436' },
  deleteIconButton: { padding: 10, marginLeft: 5 },
  logoutBtn: { marginTop: 10, marginBottom: 20, alignItems: 'center', padding: 10 }
});