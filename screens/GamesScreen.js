import { View, FlatList, ActivityIndicator, Text, StyleSheet, TextInput } from "react-native";
import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import GameCard from "../components/GameCard";
import { useFocusEffect } from '@react-navigation/native'; // Para recargar al volver

// 🚨 REEMPLAZA "TU_CLAVE_RAWG_AQUI" con tu clave de la API
const RAWG_API_KEY = "0cd419c50a144737ab5f74ae8fbdde02"; 
const BASE_URL = `https://api.rawg.io/api/games?key=${RAWG_API_KEY}`;


export default function GamesScreen({ navigation }) {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(""); // Nuevo estado para el término de búsqueda
  const [error, setError] = useState(null);

// Función para cargar los juegos (ahora con manejo de errores de datos más seguro)
  const fetchGames = async (search = "") => {
    try {
      setLoading(true);
      setError(null);

      // Si hay un término de búsqueda, lo añadimos a la URL
      const searchParam = search.length > 0 ? `&search=${search}` : '&ordering=-rating';
      const url = `${BASE_URL}${searchParam}&page_size=30`;

      const response = await axios.get(url);
      
      // 🚨 Primera verificación: ¿La respuesta trae resultados?
      if (!response.data || !response.data.results) {
          throw new Error("Respuesta de API inválida o incompleta.");
      }

      const formattedGames = response.data.results.map(game => ({
        id: game.id,
        title: game.name,
        year: game.released ? game.released.substring(0, 4) : 'N/A',
        genre: (game.genres || []).length > 0 ? game.genres[0].name : 'N/A',
        platform: (game.platforms || []).length > 0 ? game.platforms[0].platform.name : 'N/A',
        image: game.background_image || "https://via.placeholder.com/150",
        description: `Aquí irá la sinopsis completa.`, 
      }));

      setGames(formattedGames);
    } catch (error) {
      console.error("Error fetching games from RAWG:", error);
      // Si el error es una clave inválida, RAWG devuelve un error 401
      if (error.response && error.response.status === 401) {
          setError("Error de autenticación (401). ¡Revisa que tu RAWG API Key sea correcta!");
      } else {
          setError("Error al cargar juegos. Revisa tu conexión o la consola para detalles.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Se ejecuta la búsqueda cuando el término cambia (después de una breve pausa para no saturar la API)
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchGames(searchTerm);
    }, 500); // 500ms de "debounce"

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]); 

  // useFocusEffect para recargar la lista cuando volvemos de 'Details'
  useFocusEffect(
    useCallback(() => {
      fetchGames(searchTerm);
    }, [searchTerm])
  );


  // --- Renderizado ---

  if (loading && games.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4c8bf5" />
        <Text style={styles.loadingText}>Cargando videojuegos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.screenContainer}>
      
      {/* Barra de Búsqueda (TextInput) */}
      <TextInput
        style={styles.searchInput}
        placeholder="Buscar juegos (ej: God of War, Cyberpunk)"
        placeholderTextColor="#888"
        value={searchTerm}
        onChangeText={setSearchTerm}
      />

      {error && <Text style={styles.errorText}>{error}</Text>}

      {games.length === 0 && !loading ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No hay resultados para "{searchTerm}" </Text>
        </View>
      ) : (
        <FlatList
          data={games}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <GameCard
              game={item}
              onPress={() => navigation.navigate("Details", { game: item })}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: { flex: 1, backgroundColor: "black", padding: 10 },
  loadingContainer: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    backgroundColor: "black" 
  },
  loadingText: { 
    color: "white", 
    marginTop: 10, 
    fontSize: 16 
  },
  searchInput: {
    backgroundColor: '#2c2c2c', // Fondo del input oscuro
    color: 'white',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 10,
    borderColor: '#4c8bf5',
    borderWidth: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#aaa',
    fontSize: 18,
  },
  errorText: {
    color: '#ff4444',
    textAlign: 'center',
    marginBottom: 10,
  }
});