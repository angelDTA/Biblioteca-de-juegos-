import { View, FlatList, Text, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import GameCard from "../components/GameCard";

export default function FavoritesScreen({ navigation }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      loadFavorites();
    });
    return unsubscribe;
  }, [navigation]);

  const loadFavorites = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem("@favorites");
      const data = jsonValue != null ? JSON.parse(jsonValue) : [];
      setFavorites(data);
    } catch (e) {
      console.log(e);
    }
  };

  if (favorites.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.text}>No hay favoritos </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "black", padding: 10 }}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <GameCard
            game={item}
            onPress={() => navigation.navigate("Details", { game: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { color: "white", fontSize: 18 },
});
