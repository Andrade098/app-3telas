import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Switch
} from 'react-native';
import { useState } from 'react';

export default function PerfilScreen() {
  const [notificacoesAtivas, setNotificacoesAtivas] = useState(true);
  const [modoEscuro, setModoEscuro] = useState(false);

  const menuItems = [
    { 
      title: 'Conversas', 
      subtitle: 'Histórico de conversas',
      icon: '💬',
      screen: 'conversas'
    },
    { 
      title: 'Notificações', 
      subtitle: 'Minha central de notificações',
      icon: '🔔',
      screen: 'notificacoes',
      hasSwitch: true,
      switchValue: notificacoesAtivas,
      onSwitchChange: setNotificacoesAtivas
    },
    { 
      title: 'Dados da conta', 
      subtitle: 'Minhas informações da conta',
      icon: '👤',
      screen: 'dados'
    },
    { 
      title: 'Pagamentos', 
      subtitle: 'Meus saldos e cartões',
      icon: '💳',
      screen: 'pagamentos'
    },
    { 
      title: 'Clube iFood', 
      subtitle: 'Meus benefícios exclusivos',
      icon: '👑',
      screen: 'clube'
    },
    { 
      title: 'Cupons', 
      subtitle: 'Meus cupons de desconto',
      icon: '🎫',
      screen: 'cupons'
    },
    { 
      title: 'Código de entrega', 
      subtitle: 'Gerar código para entregador',
      icon: '📦',
      screen: 'codigo'
    },
    { 
      title: 'Tema', 
      subtitle: 'Modo escuro',
      icon: '🌙',
      screen: 'tema',
      hasSwitch: true,
      switchValue: modoEscuro,
      onSwitchChange: setModoEscuro
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      
      <ScrollView style={styles.scrollView}>
        
        {/* Header do Perfil */}
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>DR</Text>
          </View>
          <Text style={styles.userName}>Dispo Rodrigues</Text>
          <Text style={styles.userEmail}>dispo.rodrigues@email.com</Text>
          
          <TouchableOpacity style={styles.addPhoneButton}>
            <Text style={styles.addPhoneText}>+ Adicionar telefone de acesso</Text>
          </TouchableOpacity>
        </View>

        {/* Seção de Entregas */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Entrega mais segura</Text>
          <Text style={styles.sectionText}>
            Ative a verificação em duas etapas para maior segurança nas suas entregas
          </Text>
          <TouchableOpacity style={styles.activateButton}>
            <Text style={styles.activateButtonText}>Ativar Verificação</Text>
          </TouchableOpacity>
        </View>

        {/* Menu de Opções */}
        <View style={styles.menuSection}>
          {menuItems.map((item, index) => (
            <TouchableOpacity key={index} style={styles.menuItem}>
              <View style={styles.menuLeft}>
                <Text style={styles.menuIcon}>{item.icon}</Text>
                <View style={styles.menuTextContainer}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                </View>
              </View>
              
              {item.hasSwitch ? (
                // COMPONENTE SWITCH: Para alternar configurações
                <Switch
                  value={item.switchValue}
                  onValueChange={item.onSwitchChange}
                  trackColor={{ false: '#767577', true: '#81b0ff' }}
                  thumbColor={item.switchValue ? '#007AFF' : '#f4f3f4'}
                />
              ) : (
                <Text style={styles.menuArrow}>›</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Versão 4.56.0</Text>
          <TouchableOpacity>
            <Text style={styles.logoutText}>Sair da Conta</Text>
          </TouchableOpacity>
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
  scrollView: {
    flex: 1
  },
  profileHeader: {
    alignItems: 'center',
    padding: 24,
    borderBottomWidth: 8,
    borderBottomColor: '#f0f0f0'
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#EA1D2C',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12
  },
  avatarText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold'
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16
  },
  addPhoneButton: {
    borderWidth: 1,
    borderColor: '#EA1D2C',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20
  },
  addPhoneText: {
    color: '#EA1D2C',
    fontSize: 14,
    fontWeight: '500'
  },
  section: {
    padding: 20,
    borderBottomWidth: 8,
    borderBottomColor: '#f0f0f0'
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8
  },
  sectionText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 16
  },
  activateButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignSelf: 'flex-start'
  },
  activateButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600'
  },
  menuSection: {
    paddingVertical: 8
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  },
  menuIcon: {
    fontSize: 20,
    marginRight: 16,
    width: 24
  },
  menuTextContainer: {
    flex: 1
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 2
  },
  menuSubtitle: {
    fontSize: 12,
    color: '#666'
  },
  menuArrow: {
    fontSize: 20,
    color: '#999',
    fontWeight: 'bold'
  },
  footer: {
    padding: 20,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    marginTop: 16
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    marginBottom: 8
  },
  logoutText: {
    fontSize: 14,
    color: '#EA1D2C',
    fontWeight: '500'
  }
});