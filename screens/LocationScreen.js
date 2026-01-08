import { View, Text, Button, Alert, StyleSheet } from 'react-native';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import { useState, useEffect } from 'react';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function LocationScreen() {
  const [coords, setCoords] = useState(null);

  const getLocation = async () => {
    const { status: locStatus } = await Location.requestForegroundPermissionsAsync();
    if (locStatus !== 'granted') {
      Alert.alert('Location permission required'); 
      return;
    }

    const location = await Location.getCurrentPositionAsync({});
    setCoords(location.coords);

    const { status: notifStatus } = await Notifications.requestPermissionsAsync();
    if (notifStatus === 'granted') {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Location Retrieved 📍', 
          body: `Lat: ${location.coords.latitude}, Lng: ${location.coords.longitude}`, 
        },
        trigger: null, 
      });
    }
  };

  return (
    <View style={styles.container}>
      <Button title="Get Current Location" onPress={getLocation} /> [cite: 234]
      {coords && (
        <View style={styles.resultContainer}>
          <Text style={styles.text}>Lat: {coords.latitude}</Text> [cite: 237]
          <Text style={styles.text}>Lng: {coords.longitude}</Text> [cite: 238]
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    gap: 16,
  },
  resultContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
  }
});