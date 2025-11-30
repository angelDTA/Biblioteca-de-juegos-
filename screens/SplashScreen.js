import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing, Dimensions } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons'; 


const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
    const spinValue = useRef(new Animated.Value(0)).current; 

    const spin = () => {
        spinValue.setValue(0); 
        Animated.loop(
            Animated.timing(
                spinValue,
                {
                    toValue: 1, 
                    duration: 3000, 
                    easing: Easing.linear, 
                    useNativeDriver: true, 
                }
            )
        ).start();
    };

    useEffect(() => {
        spin(); 
    }, []);

    const spinInterpolate = spinValue.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg']
    });

    const animatedStyle = {
        transform: [{ rotate: spinInterpolate }]
    };

    return (
        <View style={styles.container}>
            <Animated.View style={[styles.iconContainer, animatedStyle]}>
                <MaterialCommunityIcons name="gamepad-variant" size={80} color="#4c8bf5" />
            </Animated.View>
            
            <Text style={styles.title}>GameHub</Text>
            <Text style={styles.subtitle}>Cargando tu experiencia gamer...</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1e1e1e', 
        width: width,
        height: height,
    },
    iconContainer: {
        marginBottom: 20,
    },
    title: {
        fontSize: 48,
        fontWeight: '900', 
        color: 'white',
        letterSpacing: 2, 
        textShadowColor: 'rgba(76, 139, 245, 0.5)', 
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#aaa',
        marginTop: 10,
    }
});