import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { cleanAndParse } from '../utils/formatInterpretation';

export default function DreamDetailScreen({ route, navigation }) {
  const { dream } = route.params;
  
  const paragraphs = cleanAndParse(dream.interpretation);

  return (
    <View style={styles.container}>
      {/* Üst Bar - stylesOptions kelimesi buradan silindi */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtn}>
          <Text style={styles.closeBtnText}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tabirnâme-i Şerif</Text>
        <View style={{ width: 40 }} /> 
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Kullanıcının Rüyası */}
        <View style={styles.userDreamBox}>
          <View style={styles.labelRow}>
            <Text style={styles.userLabel}>DÜŞÜLEN NOT</Text>
            {dream.mood && <Text style={styles.moodBadge}>{dream.mood}</Text>}
          </View>
          <Text style={styles.userText}>"{dream.content}"</Text>
          <Text style={styles.dateText}>{new Date(dream.created_at).toLocaleDateString('tr-TR')}</Text>
        </View>

        {/* AI Başlık Rozeti */}
        <View style={styles.aiHeader}>
           <Text style={styles.aiBadge}>✨ BİLGE TABİRİ</Text>
        </View>

        {/* Kartlar */}
        {paragraphs.map((item, index) => {
          const isTitle = /^\d+\./.test(item.text);
          
          return (
            <View key={index} style={[styles.paraCard, isTitle && styles.titleCard]}>
              <Text style={[styles.paraText, isTitle && styles.titleText]}>
                <Text style={styles.iconStyle}>{item.icon}</Text>
                {item.text}
              </Text>
            </View>
          );
        })}
        
        <View style={{ height: 60 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3DBBE' },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingTop: 60, 
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#F3DBBE'
  },
  closeBtn: { 
    backgroundColor: '#7D1A38', 
    width: 40, height: 40, borderRadius: 20, 
    justifyContent: 'center', alignItems: 'center',
    elevation: 4
  },
  closeBtnText: { color: '#F3DBBE', fontSize: 18, fontWeight: 'bold' },
  headerTitle: { color: '#7D1A38', fontSize: 22, fontWeight: 'bold', fontFamily: 'serif' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 40 },
  userDreamBox: { 
    backgroundColor: '#ffffff', padding: 20, borderRadius: 18, marginBottom: 25,
    borderWidth: 1.5, borderColor: '#7D1A38', borderStyle: 'dashed'
  },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  userLabel: { color: '#7D1A38', fontSize: 11, fontWeight: 'bold' },
  moodBadge: { backgroundColor: '#F3DBBE', color: '#7D1A38', fontSize: 10, paddingHorizontal: 8, borderRadius: 10 },
  userText: { color: '#7D1A38', fontSize: 15, fontStyle: 'italic', lineHeight: 22 },
  dateText: { color: '#7D1A38', fontSize: 10, marginTop: 12, textAlign: 'right', opacity: 0.6 },
  aiHeader: { marginBottom: 20, alignItems: 'center' },
  aiBadge: { backgroundColor: '#7D1A38', color: '#F3DBBE', paddingHorizontal: 20, paddingVertical: 8, borderRadius: 25, fontSize: 13, fontWeight: 'bold' },
  paraCard: { backgroundColor: '#7D1A38', padding: 20, borderRadius: 16, marginBottom: 15 },
  titleCard: { backgroundColor: '#ffffff', borderLeftWidth: 6, borderLeftColor: '#7D1A38' },
  paraText: { color: '#F3DBBE', fontSize: 16, lineHeight: 28 },
  titleText: { color: '#7D1A38', fontWeight: 'bold', fontSize: 18 },
  iconStyle: { fontSize: 20 }
});