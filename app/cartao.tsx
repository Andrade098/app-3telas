import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Image
} from 'react-native';

export default function CartaoScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#00B2EB" barStyle="light-content" />
      
      <ScrollView style={styles.scrollView}>
        
        {/* Header do Cartão */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Cartão de Crédito Mercado Pago</Text>
          <Text style={styles.headerSubtitle}>Aproveite vantagens exclusivas</Text>
        </View>

        {/* Card Principal */}
        <View style={styles.mainCard}>
          <Image 
            source={{ uri: 'https://http2.mlstatic.com/frontend-assets/ui-navigation/5.18.9/mercadopago/logo__large_plus.png' }}
            style={styles.logo}
          />
          <Text style={styles.cardTitle}>Peça seu Cartão de Crédito</Text>
          
          {/* Lista de Vantagens */}
          <View style={styles.vantagensList}>
            <View style={styles.vantagemItem}>
              <Text style={styles.vantagemIcon}>💳</Text>
              <Text style={styles.vantagemText}>Parcele suas compras em até 18x sem juros no Mercado Livre</Text>
            </View>
            
            <View style={styles.vantagemItem}>
              <Text style={styles.vantagemIcon}>🎁</Text>
              <Text style={styles.vantagemText}>Anuidade Grátis</Text>
            </View>
            
            <View style={styles.vantagemItem}>
              <Text style={styles.vantagemIcon}>🔒</Text>
              <Text style={styles.vantagemText}>Segurança e controle: acompanhe seus gastos pelo App</Text>
            </View>
            
            <View style={styles.vantagemItem}>
              <Text style={styles.vantagemIcon}>💰</Text>
              <Text style={styles.vantagemText}>Cashback em todas as compras</Text>
            </View>
          </View>

          {/* Botão de Ação */}
          <TouchableOpacity style={styles.solicitarButton}>
            <Text style={styles.solicitarButtonText}>SOLICITAR MEU CARTÃO</Text>
          </TouchableOpacity>
          
          <Text style={styles.observacao}>Aprovação sujeita à análise de crédito</Text>
        </View>

        {/* Seção de Benefícios Adicionais */}
        <View style={styles.beneficiosSection}>
          <Text style={styles.beneficiosTitle}>Mais benefícios:</Text>
          
          <View style={styles.beneficiosGrid}>
            <View style={styles.beneficioCard}>
              <Text style={styles.beneficioIcon}>🛡️</Text>
              <Text style={styles.beneficioText}>Proteção de compras</Text>
            </View>
            
            <View style={styles.beneficioCard}>
              <Text style={styles.beneficioIcon}>✈️</Text>
              <Text style={styles.beneficioText}>Seguro viagem</Text>
            </View>
            
            <View style={styles.beneficioCard}>
              <Text style={styles.beneficioIcon}>📱</Text>
              <Text style={styles.beneficioText}>App exclusivo</Text>
            </View>
            
            <View style={styles.beneficioCard}>
              <Text style={styles.beneficioIcon}>🎯</Text>
              <Text style={styles.beneficioText}>Ofertas personalizadas</Text>
            </View>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa'
  },
  scrollView: {
    flex: 1
  },
  header: {
    backgroundColor: '#00B2EB',
    padding: 20,
    alignItems: 'center'
  },
  headerTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8
  },
  headerSubtitle: {
    color: 'white',
    fontSize: 16,
    opacity: 0.9
  },
  mainCard: {
    backgroundColor: 'white',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4
  },
  logo: {
    width: 120,
    height: 40,
    marginBottom: 16
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center'
  },
  vantagensList: {
    width: '100%',
    marginBottom: 24
  },
  vantagemItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    paddingHorizontal: 8
  },
  vantagemIcon: {
    fontSize: 20,
    marginRight: 12,
    marginTop: 2
  },
  vantagemText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
    lineHeight: 20
  },
  solicitarButton: {
    backgroundColor: '#00B2EB',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 25,
    marginBottom: 12
  },
  solicitarButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  observacao: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center'
  },
  beneficiosSection: {
    backgroundColor: 'white',
    margin: 16,
    padding: 20,
    borderRadius: 12
  },
  beneficiosTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16
  },
  beneficiosGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },
  beneficioCard: {
    width: '48%',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    marginBottom: 12
  },
  beneficioIcon: {
    fontSize: 24,
    marginBottom: 8
  },
  beneficioText: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
    fontWeight: '500'
  }
});