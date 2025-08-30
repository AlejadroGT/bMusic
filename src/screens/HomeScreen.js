import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function HomeScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const goToProfile = () => {
    
    navigation.navigate('Perfil');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.select({ ios: 'padding', android: undefined })}
    >
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>bMusic</Text>
      <Text style={styles.subtitle}>Tu música, en cualquier lugar 🎧</Text>

      {/* Formulario de Login */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Iniciar sesión</Text>

        <Text style={styles.label}>Usuario</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingresa tu usuario"
          placeholderTextColor="#7E879E"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
        />

        <Text style={[styles.label, { marginTop: 12 }]}>Contraseña</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingresa tu contraseña"
          placeholderTextColor="#7E879E"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
          returnKeyType="done"
        />

        <TouchableOpacity style={styles.loginBtn} onPress={goToProfile} activeOpacity={0.9}>
          <Text style={styles.loginText}>Ingresar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Todos los derechos reservados ®BMusic Inc. 2025–2025</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E1225',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 24,
    paddingTop: 60,
  },
  title: { fontSize: 36, fontWeight: '800', color: '#19A05A', letterSpacing: 1 },
  subtitle: { marginTop: 8, fontSize: 16, color: '#C7C9D9' },

  card: {
    width: '100%',
    backgroundColor: '#111832',
    marginTop: 24,
    borderRadius: 16,
    padding: 20,
    elevation: 6,
  },
  cardTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: '800', marginBottom: 12, textAlign: 'center' },
  label: { color: '#B8C1DB', marginBottom: 6 },
  input: {
    backgroundColor: '#151B2E',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#232A43',
  },
  loginBtn: {
    marginTop: 18,
    backgroundColor: '#19A05A',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  loginText: { color: '#fff', fontSize: 16, fontWeight: '700' },

  footer: { position: 'absolute', bottom: 24, left: 24, right: 24 },
  footerText: { color: '#8E93A8', textAlign: 'center' },
});
