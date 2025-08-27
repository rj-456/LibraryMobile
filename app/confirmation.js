// app/confirmation.js

import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

export default function ConfirmationScreen() {
  // Get the data passed from the form screen
  const params = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Submission Successful! ✅</Text>
      <Text style={styles.label}>Title: {params.title}</Text>
      <Text style={styles.label}>Author: {params.author}</Text>
      <Text style={styles.label}>ISBN: {params.isbn}</Text>
      <Text style={styles.label}>Published Date: {params.publishedDate}</Text>
      <Text style={styles.label}>Genre: {params.genre}</Text>
      <View style={styles.buttonContainer}>
        <Button title="Go Back" onPress={() => router.back()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, justifyContent: 'center' },
    header: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
    label: { fontSize: 18, marginBottom: 10 },
    buttonContainer: { marginTop: 30 },
});