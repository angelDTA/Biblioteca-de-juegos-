import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import axios from "axios";

// 🚨 RECUERDA: Reemplaza "TU_CLAVE_RAWG_AQUI"
const RAWG_API_KEY = "0cd419c50a144737ab5f74ae8fbdde02"; 

// 🚨 URL DE GOOGLE APPS SCRIPT: Usamos la URL que acabas de generar
const GOOGLE_TRANSLATE_URL = "https://script.google.com/macros/s/AKfycbzgLk_0CWPT1ZwNByeUToF4h23CSeKvwBwmrThmFjBzRIp3mqXSFPQJkqbHmdCPTRWY/exec";


export default function DetailsScreen({ route }) {
  const { game } = route.params; 
  
  const [detailedGame, setDetailedGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [translationLoading, setTranslationLoading] = useState(false); 


  useEffect(() => {
    loadFavorites();
    fetchGameDetails();
  }, []);

  // --- Función de Traducción (Usando Google Apps Script) ---
  const translateText = async (text) => {
    setTranslationLoading(true);
    try {
      // Usamos POST para enviar la data
      const response = await axios.post(GOOGLE_TRANSLATE_URL, {
        q: text, // Texto a traducir
        target: "es", // Idioma destino
      });

      setTranslationLoading(false);
      
      // ✅ La respuesta del Apps Script es { translatedText: "..." }
      if (response.data && response.data.translatedText) {
          return response.data.translatedText;
      }
      
      // Si el script devuelve un error, usamos el texto original
      if (response.data && response.data.error) {
           throw new Error(`Error en el Script: ${response.data.error}`);
      }
      
      return text; // Fallback al texto original
      
    } catch (error) {
      console.error("Error al traducir (se mostrará el texto original):", error.message);
      Alert.alert("Error de Traducción", "No se pudo conectar al servicio de traducción. Se mostrará el texto original.");
      setTranslationLoading(false);
      return text; // Devolvemos el texto original en caso de cualquier fallo
    }
  };


  // --- Función para Cargar Detalles y Traducir ---
  const fetchGameDetails = async () => {
    try {
      setLoading(true);
      const DETAILS_URL = `https://api.rawg.io/api/games/${game.id}?key=${RAWG_API_KEY}`;
      
      const response = await axios.get(DETAILS_URL);
      
      const descriptionEnglish = response.data.description_raw || response.data.description || "Sinopsis no disponible.";

      // 1. Llamamos a la función de traducción
      const descriptionToDisplay = await translateText(descriptionEnglish);

      setDetailedGame({
        ...game,
        description: descriptionToDisplay,
      });
      
    } catch (error) {
      console.error("Error al cargar detalles de RAWG:", error);
      Alert.alert("Error de API", "No se pudieron cargar los detalles completos del juego.");
      setDetailedGame({
          ...game,
          description: "Error: No se pudo cargar la sinopsis. Revise su clave API o conexión a internet."
      });
    } finally {
      setLoading(false);
    }
  };


  // --- Lógica de Favoritos (Sin cambios) ---
  const loadFavorites = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem("@favorites");
      const data = jsonValue != null ? JSON.parse(jsonValue) : [];
      setFavorites(data);
      setIsFavorite(data.some((g) => g.id === game.id));
    } catch (e) {
      console.log(e);
    }
  };

  const toggleFavorite = async () => {
    try {
      let newFavorites;
      if (isFavorite) {
        newFavorites = favorites.filter((g) => g.id !== game.id);
        Alert.alert("Eliminado", `${game.title} se ha eliminado de favoritos 😢`);
      } else {
        newFavorites = [...favorites, detailedGame || game]; 
        Alert.alert("Agregado", `${game.title} agregado a favoritos ⭐`);
      }

      setFavorites(newFavorites);
      setIsFavorite(!isFavorite);
      await AsyncStorage.setItem("@favorites", JSON.stringify(newFavorites));

    } catch (e) {
      console.log(e);
    }
  };

  
  if (loading || !detailedGame) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4c8bf5" />
        <Text style={styles.loadingText}>
            {translationLoading ? "Traduciendo sinopsis al español..." : "Cargando sinopsis..."}
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: detailedGame.image }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.title}>{detailedGame.title}</Text>
        <Text style={styles.sub}>
          🎮 {detailedGame.platform}   |   📅 {detailedGame.year}
        </Text>
        <Text style={styles.sub}>📂 {detailedGame.genre}</Text>

        <Text style={styles.description}>{detailedGame.description}</Text>

        <TouchableOpacity 
            style={[styles.button, isFavorite ? styles.removeButton : styles.addButton]} 
            onPress={toggleFavorite}
        >
          <Text style={styles.buttonText}>
            {isFavorite ? "Remover de Favoritos ❌" : "Agregar a Favoritos ⭐"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "black" },
  loadingText: { color: "white", marginTop: 10, fontSize: 16 },
  image: {
    width: "100%",
    height: 250,
  },
  content: { padding: 15 },
  title: {
    color: "white",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 5,
  },
  sub: {
    color: "#bbb",
    fontSize: 14,
    marginBottom: 5,
  },
  description: {
    color: "white",
    fontSize: 16,
    marginVertical: 15,
    lineHeight: 22,
  },
  addButton: {
    backgroundColor: "#4c8bf5",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  removeButton: {
    backgroundColor: "#d9534f",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});