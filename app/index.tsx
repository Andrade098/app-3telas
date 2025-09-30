import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>N1-AT1 - Clone iFood</Text>
      <Text style={styles.subtitle}>3 Telas Clonadas</Text>
      
      {/* Tente estas variações - uma delas vai funcionar */}
      <Link href="/loja" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>🏪 Tela 1 - Loja</Text>
        </TouchableOpacity>
      </Link>
      
      <Link href="/perfil" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>👤 Tela 2 - Perfil</Text>
        </TouchableOpacity>
      </Link>
      
      <Link href="/cartao" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>💳 Tela 3 - Cartão</Text>
        </TouchableOpacity>
      </Link>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333'
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 40,
    color: '#666',
    textAlign: 'center'
  },
  button: {
    backgroundColor: '#EA1D2C',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
    width: 250
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600'
  }
});