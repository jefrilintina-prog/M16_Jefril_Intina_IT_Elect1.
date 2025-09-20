import React from 'react';
import { SafeAreaView } from 'react-native';
import Comment from './Comment';
import Chatbot from './Chatbot'

// adjust path if in components folder

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
    <Comment/>
    <Chatbot/>
    </SafeAreaView>
  );
}