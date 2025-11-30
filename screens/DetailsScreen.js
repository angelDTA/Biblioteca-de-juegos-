import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Image, Dimensions, FlatList, TouchableOpacity } from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialCommunityIcons } from '@expo/vector-icons';

const RAWG_API_KEY = "0cd419c50a144737ab5f74ae8fbdde02";

const { width } = Dimensions.get('window');

const ReviewCard = ({ review }) => {
    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <MaterialCommunityIcons
                    key={i}
                    name={i <= rating ? "star" : "star-outline"}
                    size={18}
                    color="#FFD700"
                    style={{ marginRight: 2 }}
                />
            );
        }
        return <View style={{ flexDirection: 'row' }}>{stars}</View>;
    };

    return (
        <View style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
                <Text style={styles.reviewAuthor}>{review.author}</Text>
                {renderStars(review.rating)}
            </View>
            <Text style={styles.reviewText}>{review.text}</Text>
        </View>
    );
};

export default function DetailsScreen({ route, navigation }) {
    const { game } = route.params;

    const [gameDetails, setGameDetails] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const generateDynamicReviews = (gameTitle) => {
        const adjectives = ["impresionante", "emocionante", "mediocre", "innovador", "divertido", "decepcionante", "perfecto", "aceptable", "original"];
        const nouns = ["historia", "jugabilidad", "gráficos", "diseño de niveles", "música", "optimización", "dificultad"];
        const authors = ["FanaticGamer", "ProReviewer", "CasualPlayer", "MegaCritico", "SinopsisUser", "BetaTester", "PlayerX"];

        const generateReview = (id) => {
            const author = authors[Math.floor(Math.random() * authors.length)] + id;
            const rating = Math.floor(Math.random() * 5) + 1;
            const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
            const noun = nouns[Math.floor(Math.random() * nouns.length)];

            let text = `La ${noun} de ${gameTitle} es ${adj}. `;
            if (rating >= 4) {
                text += "¡Totalmente recomendado!";
            } else if (rating === 3) {
                text += "Es decente, pero podría mejorar.";
            } else {
                text += "Le faltan detalles importantes para destacar.";
            }

            return { id, author, rating, text };
        };

        const reviewCount = Math.floor(Math.random() * 4) + 3;
        const newReviews = Array.from({ length: reviewCount }, (_, i) => generateReview(i + 1));
        setReviews(newReviews);
    };

    const fetchGameDetails = async () => {
        try {
            const response = await fetch(`https://api.rawg.io/api/games/${game.id}?key=${RAWG_API_KEY}`);
            const data = await response.json();

            setGameDetails({
                ...game,
                description: data.description_raw || "Sinopsis no disponible.",
                releaseDate: data.released,
            });

            generateDynamicReviews(data.name || game.title);

        } catch (error) {
            console.error("Error al obtener detalles:", error);
            setGameDetails(game);
            generateDynamicReviews(game.title);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        navigation.setOptions({ title: game.title || "Detalles del Juego" });
        fetchGameDetails();
    }, [game.id]);

    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#4c8bf5" />
                <Text style={styles.loadingText}>Cargando sinopsis...</Text>
            </View>
        );
    }
    return (
        <ScrollView style={styles.container}>
            {gameDetails.image && (
                <Image
                    source={{ uri: gameDetails.image }}
                    style={styles.imageHeader}
                />
            )}

            <View style={styles.content}>
                <Text style={styles.gameTitle}>{gameDetails.title}</Text>

                <Text style={styles.sectionTitle}>Sinopsis</Text>
                <View style={styles.divider} />

                <Text style={styles.descriptionText}>{gameDetails.description}</Text>

                <Text style={styles.sectionTitle}>Reseñas de la Comunidad</Text>
                <View style={styles.divider} />

                <FlatList
                    data={reviews}
                    renderItem={({ item }) => <ReviewCard review={item} />}
                    keyExtractor={(item) => item.id.toString()}
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.reviewsListContainer}
                />

                <TouchableOpacity
                    style={styles.favButton}
                    onPress={async () => {
                        try {
                            const jsonValue = await AsyncStorage.getItem("@favorites");
                            const favorites = jsonValue != null ? JSON.parse(jsonValue) : [];

                            const exists = favorites.some(f => f.id === gameDetails.id);
                            if (!exists) {
                                favorites.push(gameDetails);
                                await AsyncStorage.setItem("@favorites", JSON.stringify(favorites));
                            }

                            alert("Agregado a favoritos");
                        } catch (e) {
                            console.log(e);
                            alert("No se pudo guardar");
                        }
                    }}
                >
                    <Text style={styles.favButtonText}>⭐ Agregar a Favoritos</Text>
                </TouchableOpacity>

            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1e1e1e',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1e1e1e',
    },
    loadingText: {
        color: 'white',
        marginTop: 10,
    },
    imageHeader: {
        width: width,
        height: width * 0.6,
        resizeMode: 'cover',
    },
    content: {
        padding: 15,
    },
    gameTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#4c8bf5',
        marginTop: 15,
    },
    divider: {
        height: 2,
        backgroundColor: '#333333',
        marginVertical: 10,
        width: '100%',
    },
    descriptionText: {
        fontSize: 16,
        color: '#CCCCCC',
        lineHeight: 24,
        marginBottom: 20,
    },
    reviewCard: {
        backgroundColor: '#282828',
        borderRadius: 10,
        padding: 15,
        marginRight: 15,
        width: width * 0.8,
        minHeight: 150,
        borderLeftWidth: 3,
        borderLeftColor: '#4CAF50',
    },
    reviewHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    reviewAuthor: {
        fontWeight: 'bold',
        color: 'white',
        fontSize: 16,
    },
    reviewText: {
        color: '#CCCCCC',
        fontSize: 14,
    },
    reviewsListContainer: {
        paddingVertical: 10,
        paddingRight: 15,
    },

    favButton: {
        backgroundColor: "#4c8bf5",
        paddingVertical: 12,
        borderRadius: 10,
        marginTop: 25,
        alignItems: "center",
    },
    favButtonText: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
    },
});
