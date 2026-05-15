import React, { useState } from 'react';
import { 
  StyleSheet, Text, View, TextInput, TouchableOpacity, 
  SafeAreaView, KeyboardAvoidingView, Platform, ScrollView 
} from 'react-native';

export default function App() {
  const [screen, setScreen] = useState('Login'); // Navigasi sederhana
  const [formData, setFormData] = useState({
    nama: '', email: '', phone: '', pass: '', confirmPass: ''
  });
  const [error, setError] = useState('');

  // --- LOGIKA VALIDASI (Security Logic) ---
  const handleRegister = () => {
    const emailRegex = /\S+@\S+\.\S+/;
    const phoneRegex = /^[0-9]+$/;

    if (!formData.nama || !formData.email || !formData.phone || !formData.pass) {
      setError('Semua field wajib diisi!');
    } else if (!emailRegex.test(formData.email)) {
      setError('Format Email salah!');
    } else if (!phoneRegex.test(formData.phone) || formData.phone.length < 10) {
      setError('Nomor HP harus angka & min. 10 digit!');
    } else if (formData.pass !== formData.confirmPass) {
      setError('Password & Confirm Password harus sama!');
    } else {
      setError('');
      setScreen('Home');
    }
  };

  // --- SCREEN 1: LOGIN ---
  if (screen === 'Login') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Welcome Back 🛡️</Text>
          <TextInput style={styles.input} placeholder="Email" />
          <TextInput style={styles.input} placeholder="Password" secureTextEntry />
          <TouchableOpacity style={styles.btnPrimary} onPress={() => setScreen('Home')}>
            <Text style={styles.btnText}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setScreen('Register')}>
            <Text style={styles.linkText}>Belum punya akun? Daftar Disini</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // --- SCREEN 2: REGISTER ---
  if (screen === 'Register') {
    return (
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <ScrollView contentContainerStyle={styles.scrollCenter}>
            <View style={styles.card}>
              <Text style={styles.title}>Create Account 🔐</Text>
              {error ? <Text style={styles.errorText}>{error}</Text> : null}
              
              <TextInput style={styles.input} placeholder="Nama Lengkap" 
                onChangeText={(val) => setFormData({...formData, nama: val})} />
              
              <TextInput style={styles.input} placeholder="Email (RegEx)" 
                keyboardType="email-address"
                onChangeText={(val) => setFormData({...formData, email: val})} />
              
              <TextInput style={styles.input} placeholder="Nomor Phone (Min 10 digit)" 
                keyboardType="numeric"
                onChangeText={(val) => setFormData({...formData, phone: val})} />
              
              <TextInput style={styles.input} placeholder="Password" secureTextEntry
                onChangeText={(val) => setFormData({...formData, pass: val})} />
              
              <TextInput style={styles.input} placeholder="Confirm Password" secureTextEntry
                onChangeText={(val) => setFormData({...formData, confirmPass: val})} />

              <TouchableOpacity style={styles.btnPrimary} onPress={handleRegister}>
                <Text style={styles.btnText}>Submit</Text>
              </TouchableOpacity>
              
              <TouchableOpacity onPress={() => setScreen('Login')}>
                <Text style={styles.linkText}>Sudah punya akun? Login</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  // --- SCREEN 3: HOME ---
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Success! ✅</Text>
        <Text style={styles.welcomeMsg}>Welcome, {formData.nama || 'User'}!</Text>
        <TouchableOpacity style={styles.btnSecondary} onPress={() => setScreen('Login')}>
          <Text style={styles.btnText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5', justifyContent: 'center' },
  scrollCenter: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  card: { backgroundColor: 'white', padding: 25, borderRadius: 15, elevation: 4 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#1a73e8' },
  input: { borderBottomWidth: 1, borderColor: '#ddd', padding: 10, marginBottom: 15 },
  btnPrimary: { backgroundColor: '#1a73e8', padding: 15, borderRadius: 10, marginTop: 10 },
  btnSecondary: { backgroundColor: '#5f6368', padding: 15, borderRadius: 10, marginTop: 20 },
  btnText: { color: 'white', textAlign: 'center', fontWeight: 'bold' },
  linkText: { color: '#1a73e8', textAlign: 'center', marginTop: 15 },
  errorText: { color: 'red', marginBottom: 10, textAlign: 'center' },
  welcomeMsg: { fontSize: 18, textAlign: 'center', color: '#333' }
});
