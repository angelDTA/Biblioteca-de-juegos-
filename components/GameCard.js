import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function GameCard({ game, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: game.image }} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title} numberOfLines={1}>{game.title}</Text>
        <Text style={styles.sub}>{game.platform} | {game.genre}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    padding: 12, // Aumentamos el padding
    marginVertical: 8, // Aumentamos el margen vertical
    backgroundColor: "#1c1c1c", // Un gris más oscuro para la tarjeta
    borderRadius: 15, // ¡El toque "redondeado" de la tarjeta!
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8, // Sombra para Android
  },
  image: { 
    width: 65, 
    height: 65, 
    borderRadius: 32.5, // ¡Esto hace la imagen perfectamente redonda! (Mitad de ancho/alto)
    marginRight: 15, 
    borderWidth: 2,
    borderColor: '#4c8bf5' // Borde con el color principal
  },
  textContainer: {
    flex: 1, // Asegura que el texto use el espacio restante
  },
  title: { 
    color: "white", 
    fontSize: 18, // Título un poco más grande
    fontWeight: "bold" 
  },
  sub: { 
    color: "#999", // Subtexto más suave
    fontSize: 13,
    marginTop: 2
  },
});