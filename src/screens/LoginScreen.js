import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { supabase } from '../api/supabaseClient';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) Alert.alert('Hata', 'Giriş yapılamadı: ' + error.message);
    setLoading(false);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🌙 Tabirnâme</Text>
      <Text style={styles.subtitle}>Rüyalarınızın hikmetli kapısını aralayın.</Text>

      <View style={styles.inputCard}>
        <TextInput 
          placeholder="E-posta" 
          value={email} 
          onChangeText={setEmail} 
          style={styles.input} 
          autoCapitalize="none"
        />
        <TextInput 
          placeholder="Şifre" 
          value={password} 
          onChangeText={setPassword} 
          secureTextEntry 
          style={styles.input} 
        />
        
        <TouchableOpacity style={styles.primaryButton} onPress={handleLogin} disabled={loading}>
          {loading ? <ActivityIndicator color="#F3DBBE" /> : <Text style={styles.buttonText}>Giriş Yap</Text>}
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Register')} style={styles.linkButton}>
        <Text style={styles.linkText}>Hesabınız yok mu? <Text style={{fontWeight: 'bold'}}>Kayıt Olun</Text></Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 30, backgroundColor: '#F3DBBE' },
  logo: { fontSize: 36, fontWeight: 'bold', textAlign: 'center', color: '#7D1A38', marginBottom: 10, fontFamily: 'serif' },
  subtitle: { textAlign: 'center', color: '#7D1A38', opacity: 0.7, marginBottom: 40, fontSize: 14 },
  inputCard: { backgroundColor: '#fff', padding: 20, borderRadius: 20, elevation: 5 },
  input: { backgroundColor: '#F9F9F9', padding: 15, borderRadius: 12, marginBottom: 15, borderWidth: 1, borderColor: '#7D1A38', color: '#7D1A38' },
  primaryButton: { backgroundColor: '#7D1A38', padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#F3DBBE', fontWeight: 'bold', fontSize: 16 },
  linkButton: { marginTop: 25, alignItems: 'center' },
  linkText: { color: '#7D1A38', fontSize: 14 }
});