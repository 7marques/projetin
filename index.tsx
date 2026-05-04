import { Image } from 'expo-image';
import { Platform, StyleSheet, TextInput, FlatList, TouchableOpacity } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Ionicons } from '@expo/vector-icons'; // Importando ícones

export default function HomeScreen() {
  // Dados fictícios para a grade de recomendados
  const recommendedBooks = [
    { id: '1', title: 'O Hobbit' },
    { id: '2', title: '1984' },
    { id: '3', title: 'Dom Casmurro' },
    { id: '4', title: 'Duna' },
  ];

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D1E8FF', dark: '#1A2A3A' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      
      {/* Título Personalizado */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Book - Logger</ThemedText>
        <HelloWave />
      </ThemedView>

      {/* 1. Ferramenta de Pesquisa */}
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Buscar Livros</ThemedText>
        <ThemedView style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#888" />
          <TextInput 
            placeholder="Título, autor ou ISBN..." 
            style={styles.searchInput}
            placeholderTextColor="#888"
          />
        </ThemedView>
      </ThemedView>

      {/* 2. Menu de Configurações / Login */}
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Sua Conta</ThemedText>
        <TouchableOpacity style={styles.loginButton}>
          <Ionicons name="person-circle-outline" size={24} color="#fff" />
          <ThemedText style={styles.loginButtonText}>Acessar Perfil / Login</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      {/* 3. Grade de Recomendados */}
      <ThemedView style={styles.sectionContainer}>
        <ThemedText type="subtitle">Recomendados para você</ThemedText>
        <ThemedView style={styles.gridContainer}>
          {recommendedBooks.map((item) => (
            <ThemedView key={item.id} style={styles.gridItem}>
              <Ionicons name="book-outline" size={40} color="#A1CEDC" />
              <ThemedText type="defaultSemiBold" style={{ textAlign: 'center' }}>
                {item.title}
              </ThemedText>
            </ThemedView>
          ))}
        </ThemedView>
      </ThemedView>

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  sectionContainer: {
    gap: 12,
    marginBottom: 24,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 45,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  loginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1D3D47',
    padding: 12,
    borderRadius: 8,
    gap: 10,
  },
  loginButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%', // Simula duas colunas
    aspectRatio: 1,
    backgroundColor: 'rgba(0,0,0,0.03)',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    borderWidth: 1,
    borderColor: '#eee',
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});