import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';

// Message component to display each chat message, receives message as prop
const Message = ({ message }) => {
  const isUser = message.sender === 'user';
  return (
    <View
      style={[
        styles.messageContainer,
        isUser ? styles.userMessage : styles.botMessage,
      ]}
    >
      <Text style={styles.messageText}>{message.text}</Text>
    </View>
  );
};

const App = () => {
  // State to hold chat messages
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hello! How can I help you today?', sender: 'bot' },
  ]);

  // State for user input text
  const [inputText, setInputText] = useState('');

  // Simple bot reply logic
  const botReply = (message) => {
    if (message.toLowerCase().includes('hello')) {
      return "Hi! What's up?";
    } else if (message.toLowerCase().includes('how are you')) {
      return "I'm a bot, but I'm good!";
    } else {
      return "Sorry, I didn't understand that.";
    }
  };

  // Handle sending a message
  const sendMessage = () => {
    if (inputText.trim() === '') return;

    const userMessage = {
      id: Math.random().toString(),
      text: inputText,
      sender: 'user',
    };

    // Add user message
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setInputText('');

    // Add bot response after delay to simulate typing
    setTimeout(() => {
      const reply = {
        id: Math.random().toString(),
        text: botReply(userMessage.text),
        sender: 'bot',
      };
      setMessages((prevMessages) => [...prevMessages, reply]);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Message message={item} />}
        contentContainerStyle={styles.chatContainer}
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Type a message"
        />
        <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>Send</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },
  chatContainer: {
    padding: 10,
  },
  messageContainer: {
    maxWidth: '70%',
    padding: 10,
    borderRadius: 10,
    marginVertical: 5,
  },
  userMessage: {
    backgroundColor: '#0084ff',
    alignSelf: 'flex-end',
  },
  botMessage: {
    backgroundColor: '#e5e5ea',
    alignSelf: 'flex-start',
  },
  messageText: {
    color: '#fff',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    backgroundColor: '#fff',
  },
  input: {
    backgroundColor: '#eee',
    flex: 1,
    paddingHorizontal: 10,
    borderRadius: 20,
    fontSize: 16,
    marginBottom: 50,
  },
  sendButton: {
    backgroundColor: '#0084ff',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginLeft: 10,
    borderRadius: 20,
    marginBottom: 50,
  },
});

export default App;
