import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from "react-native";

// 🚨 RUTA LOCAL: Usamos require() para cargar tu imagen
// Ajusta la cantidad de "../" si tu estructura es diferente.
const BG_IMAGE_LOCAL = require('../assets/kratos.jpg'); 

// Componente de Tarjeta de Opción (reutilizable)
const OptionCard = ({ title, subtitle, icon, onPress }) => (
    <TouchableOpacity style={styles.card} onPress={onPress}>
        <Text style={styles.cardIcon}>{icon}</Text>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSubtitle}>{subtitle}</Text>
    </TouchableOpacity>
);

export default function HomeScreen({ navigation }) {
  return (
    // Usamos la variable local en 'source'
    <ImageBackground source={BG_IMAGE_LOCAL} style={styles.container}> 
      <View style={styles.overlay} /> 

      <View style={styles.content}>
        <Text style={styles.mainTitle}>🎮 Sinopsis Gamer</Text>
        <Text style={styles.mainSubtitle}>Organiza y explora tu estantería digital.</Text>

        <View style={styles.cardsContainer}>
            
            {/* Tarjeta 1: Explorar Juegos */}
            <OptionCard
                title="Explorar Juegos"
                subtitle="Ver el catálogo completo con el buscador."
                icon="🕹️"
                onPress={() => navigation.navigate("Games")}
            />

            {/* Tarjeta 2: Favoritos */}
            <OptionCard
                title="Mi Estantería"
                subtitle="Accede a tus títulos favoritos guardados."
                icon="⭐"
                onPress={() => navigation.navigate("Favorites")}
            />
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    width: '100%',
    height: '100%', 
    resizeMode: 'cover',
  },
  overlay: { 
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.75)', 
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  mainTitle: { 
    fontSize: 42,
    fontWeight: "bold", 
    color: 'white', 
    marginBottom: 5,
    textAlign: 'center',
  },
  mainSubtitle: {
    fontSize: 16,
    color: '#aaa',
    marginBottom: 60, 
    textAlign: 'center',
  },
  cardsContainer: {
    width: '100%',
    maxWidth: 400, 
    alignItems: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: 'rgba(30, 30, 30, 0.8)', 
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#4c8bf5', 
    shadowColor: '#4c8bf5', 
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10, 
  },
  cardIcon: {
    fontSize: 30,
    marginBottom: 10,
  },
  cardTitle: { 
    color: 'white', 
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  cardSubtitle: {
    color: '#ccc',
    fontSize: 14,
    textAlign: 'center',
  }
});