import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { supabase } from '../api/supabaseClient';

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!email || !password) return Alert.alert("Uyarı", "Lütfen tüm alanları doldurun.");
    setLoading(true);
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) Alert.alert('Hata', error.message);
    else Alert.alert('Başarılı', 'Kayıt başarılı! Giriş yapabilirsiniz.');
    setLoading(false);
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backArrow}>
        <Text style={styles.backText}>← Geri</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Yeni Hesap Oluştur</Text>
      
      <View style={styles.inputCard}>
        <TextInput 
          placeholder="E-posta Adresiniz" 
          value={email} 
          onChangeText={setEmail} 
          style={styles.input} 
          autoCapitalize="none"
        />
        <TextInput 
          placeholder="Şifre Belirleyin" 
          value={password} 
          onChangeText={setPassword} 
          secureTextEntry 
          style={styles.input} 
        />
        
        <TouchableOpacity style={styles.primaryButton} onPress={handleRegister} disabled={loading}>
          {loading ? <ActivityIndicator color="#F3DBBE" /> : <Text style={styles.buttonText}>Üye Ol</Text>}
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.linkButton}>
        <Text style={styles.linkText}>Zaten üye misiniz? <Text style={{fontWeight: 'bold'}}>Giriş Yap</Text></Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 30, backgroundColor: '#F3DBBE' },
  backArrow: { position: 'absolute', top: 60, left: 20 },
  backText: { color: '#7D1A38', fontWeight: 'bold' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#7D1A38', marginBottom: 30, textAlign: 'center' },
  inputCard: { backgroundColor: '#fff', padding: 20, borderRadius: 20, elevation: 5 },
  input: { backgroundColor: '#F9F9F9', padding: 15, borderRadius: 12, marginBottom: 15, borderWidth: 1, borderColor: '#7D1A38', color: '#7D1A38' },
  primaryButton: { backgroundColor: '#7D1A38', padding: 15, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: '#F3DBBE', fontWeight: 'bold' },
  linkButton: { marginTop: 25, alignItems: 'center' },
  linkText: { color: '#7D1A38' }
});