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
    padding: 12, 
    marginVertical: 8, 
    backgroundColor: "#1c1c1c", 
    borderRadius: 15, 
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8, 
  },
  image: { 
    width: 65, 
    height: 65, 
    borderRadius: 32.5, 
    marginRight: 15, 
    borderWidth: 2,
    borderColor: '#4c8bf5' 
  },
  textContainer: {
    flex: 1, 
  },
  title: { 
    color: "white", 
    fontSize: 18, 
    fontWeight: "bold" 
  },
  sub: { 
    color: "#999", 
    fontSize: 13,
    marginTop: 2
  },
});