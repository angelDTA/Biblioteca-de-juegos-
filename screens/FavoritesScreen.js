import { View, FlatList, Text, StyleSheet, TouchableOpacity, TextInput } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import GameCard from "../components/GameCard";

export default function FavoritesScreen({ navigation }) {
  const [favorites, setFavorites] = useState([]);
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [noteText, setNoteText] = useState("");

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

  const saveFavorites = async (newList) => {
    setFavorites(newList);
    await AsyncStorage.setItem("@favorites", JSON.stringify(newList));
  };

  const removeFavorite = async (id) => {
    try {
      const newList = favorites.filter((item) => item.id !== id);
      saveFavorites(newList);
    } catch (e) {
      console.log(e);
    }
  };

  const saveNote = async (id) => {
    const newList = favorites.map((item) =>
      item.id === id ? { ...item, note: noteText } : item
    );
    saveFavorites(newList);
    setEditingNoteId(null);
    setNoteText("");
  };

  const deleteNote = async (id) => {
    const newList = favorites.map((item) =>
      item.id === id ? { ...item, note: null } : item
    );
    saveFavorites(newList);
  };

  if (favorites.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.text}>No hay favoritos</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "black", padding: 10 }}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          const isEditing = editingNoteId === item.id;

          return (
            <View style={styles.cardContainer}>
              <GameCard
                game={item}
                onPress={() => navigation.navigate("Details", { game: item })}
              />

              {item.note && !isEditing && (
                <View style={styles.noteBox}>
                  <Text style={styles.noteTitle}>Tu Nota:</Text>
                  <Text style={styles.noteText}>{item.note}</Text>

                  <View style={styles.row}>
                    <TouchableOpacity
                      style={styles.editButton}
                      onPress={() => {
                        setEditingNoteId(item.id);
                        setNoteText(item.note);
                      }}
                    >
                      <Text style={styles.editText}>Editar nota</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.deleteNoteButton}
                      onPress={() => deleteNote(item.id)}
                    >
                      <Text style={styles.deleteNoteText}>Eliminar nota</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}

              {isEditing && (
                <View style={styles.noteEditor}>
                  <TextInput
                    style={styles.input}
                    placeholder="Escribe tu nota..."
                    placeholderTextColor="#888"
                    value={noteText}
                    onChangeText={setNoteText}
                    multiline
                  />

                  <TouchableOpacity
                    style={styles.saveButton}
                    onPress={() => saveNote(item.id)}
                  >
                    <Text style={styles.saveText}>Guardar Nota</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => {
                      setEditingNoteId(null);
                      setNoteText("");
                    }}
                  >
                    <Text style={styles.cancelText}>Cancelar</Text>
                  </TouchableOpacity>
                </View>
              )}

              {!item.note && !isEditing && (
                <TouchableOpacity
                  style={styles.addNoteButton}
                  onPress={() => {
                    setEditingNoteId(item.id);
                    setNoteText("");
                  }}
                >
                  <Text style={styles.addNoteText}>Agregar Nota</Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeFavorite(item.id)}
              >
                <Text style={styles.removeText}>Quitar de Favoritos</Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { color: "white", fontSize: 18 },
  cardContainer: {
    marginBottom: 20,
    backgroundColor: "#1e1e1e",
    borderRadius: 10,
    paddingBottom: 10,
  },
  noteBox: {
    backgroundColor: "#2c2c2c",
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
  },
  noteTitle: {
    color: "#4c8bf5",
    fontWeight: "bold",
    marginBottom: 5,
    fontSize: 16,
  },
  noteText: { color: "white", fontSize: 15 },
  row: {
    flexDirection: "row",
    marginTop: 10,
    gap: 10,
  },
  addNoteButton: {
    backgroundColor: "#4c8bf5",
    paddingVertical: 10,
    marginTop: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  addNoteText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  noteEditor: {
    marginTop: 10,
    backgroundColor: "#2c2c2c",
    padding: 10,
    borderRadius: 10,
  },
  input: {
    backgroundColor: "#1a1a1a",
    color: "white",
    borderRadius: 8,
    padding: 10,
    minHeight: 60,
    textAlignVertical: "top",
  },
  saveButton: {
    backgroundColor: "#4CAF50",
    padding: 10,
    marginTop: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  saveText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  cancelButton: {
    backgroundColor: "#555",
    padding: 10,
    marginTop: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  cancelText: {
    color: "white",
    fontSize: 15,
  },
  editButton: {
    flex: 1,
    backgroundColor: "#4c8bf5",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  editText: { color: "white", fontWeight: "bold" },
  deleteNoteButton: {
    flex: 1,
    backgroundColor: "#d9534f",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  deleteNoteText: { color: "white", fontWeight: "bold" },
  removeButton: {
    backgroundColor: "#d9534f",
    paddingVertical: 10,
    marginTop: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  removeText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
