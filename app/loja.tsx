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

export default function LojaScreen() {
  // Dados dos produtos com caminhos CORRETOS
  const produtos = [
    { 
      id: 1, 
      nome: 'Metade Cenoura com Cobertura', 
      preco: 'R$ 30,00', 
      imagem: require('@/assets/images/metadecenoura.png') 
    },
    { 
      id: 2, 
      nome: 'Bolo Cenoura com Cobertura', 
      preco: 'R$ 52,00', 
      imagem: require('@/assets/images/bolocenoura.png') 
    },
    { 
      id: 3, 
      nome: 'Bolo de Formigueiro', 
      preco: 'R$ 34,00', 
      imagem: require('@/assets/images/boloformigueiro.png') 
    },
    { 
      id: 4, 
      nome: 'Metade Milho', 
      preco: 'R$ 23,00', 
      imagem: require('@/assets/images/metademilho.png') 
    },
    { 
      id: 5, 
      nome: 'Bolo de Milho', 
      preco: 'R$ 38,00', 
      imagem: require('@/assets/images/bolodemilho.png') 
    },
    { 
      id: 6, 
      nome: 'Bolo Mandioca Romeo e Julieta', 
      preco: 'R$ 48,00', 
      imagem: require('@/assets/images/bolomandioca.png') 
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#EA1D2C" barStyle="light-content" />
      
      {/* Header da Loja */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Bolos do Flávio - Águas Claras</Text>
        <Text style={styles.headerSubtitle}>Entrega grátis - 1,0 km - Min R$ 20,00</Text>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoText}>• 4,9 ★ (500+ avaliações)</Text>
          <Text style={styles.infoText}>• ⭐ 4 de 5 estrelas</Text>
        </View>
        
        <View style={styles.deliveryInfo}>
          <Text style={styles.deliveryText}>Entrega: 35-45 min - Grátis</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView}>
        {/* Seção Destaques */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Destaques</Text>
          
          {/* Grid de Produtos */}
          <View style={styles.produtosGrid}>
            {produtos.map((produto) => (
              <TouchableOpacity key={produto.id} style={styles.produtoCard}>
                {/* COMPONENTE IMAGE: Exibe a imagem do bolo */}
                <Image 
                  source={produto.imagem} 
                  style={styles.produtoImage}
                  resizeMode="cover"
                />
                <Text style={styles.produtoPreco}>{produto.preco}</Text>
                <Text style={styles.produtoNome}>{produto.nome}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Promoção adicional */}
          <View style={styles.promocaoCard}>
            <Text style={styles.promocaoText}>🎉 R$ 50 de desconto em compras acima de R$ 100</Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  header: {
    backgroundColor: '#EA1D2C',
    padding: 16,
    paddingTop: 8
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4
  },
  headerSubtitle: {
    color: 'white',
    fontSize: 14,
    marginBottom: 8,
    opacity: 0.9
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8
  },
  infoText: {
    color: 'white',
    fontSize: 12,
    opacity: 0.9
  },
  deliveryInfo: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center'
  },
  deliveryText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600'
  },
  scrollView: {
    flex: 1
  },
  section: {
    padding: 16
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333'
  },
  produtosGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },
  produtoCard: {
    width: '48%',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2
  },
  produtoImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 8
  },
  produtoPreco: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#EA1D2C',
    marginBottom: 4
  },
  produtoNome: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
    lineHeight: 16,
    fontWeight: '500'
  },
  promocaoCard: {
    backgroundColor: '#fff3cd',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#ffc107',
    marginTop: 8
  },
  promocaoText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#856404',
    textAlign: 'center'
  }
});