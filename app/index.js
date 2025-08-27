// app/index.js

import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';

export default function BookFormScreen() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [publishedDate, setPublishedDate] = useState('');
  const [genre, setGenre] = useState('');

  const handleSubmit = () => {
    // Use router.push to navigate and pass data
    router.push({
      pathname: '/confirmation',
      params: { title, author, isbn, publishedDate, genre },
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Title</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Enter book title" />

      <Text style={styles.label}>Author</Text>
      <TextInput style={styles.input} value={author} onChangeText={setAuthor} placeholder="Enter author's name" />

      <Text style={styles.label}>ISBN</Text>
      <TextInput style={styles.input} value={isbn} onChangeText={setIsbn} placeholder="Enter 13-digit ISBN" keyboardType="numeric" />

      <Text style={styles.label}>Published Date</Text>
      <TextInput style={styles.input} value={publishedDate} onChangeText={setPublishedDate} placeholder="YYYY-MM-DD" />

      <Text style={styles.label}>Genre</Text>
      <TextInput style={styles.input} value={genre} onChangeText={setGenre} placeholder="Enter genre" />

      <Button title="Submit" onPress={handleSubmit} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
    container: { padding: 20 },
    label: { fontSize: 16, marginBottom: 5 },
    input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 5, marginBottom: 15, fontSize: 16 },
});