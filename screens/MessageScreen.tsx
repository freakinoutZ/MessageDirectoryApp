import React, { useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Contact, Message } from "../data/directoryData";

type Props = {
  contact: Contact;
  onBack: () => void;
  onSendMessage: (text: string) => void;
};

export default function MessageScreen({
  contact,
  onBack,
  onSendMessage,
}: Props) {
  const [newMessage, setNewMessage] = useState("");
  const [searchText, setSearchText] = useState("");

  const filteredMessages = useMemo(() => {
    const keyword = searchText.trim().toLowerCase();

    if (keyword.length === 0) {
      return contact.messages;
    }

    return contact.messages.filter((message) =>
      message.text.toLowerCase().includes(keyword)
    );
  }, [searchText, contact.messages]);

  const handleSend = () => {
    const trimmedMessage = newMessage.trim();

    if (trimmedMessage.length === 0) {
      return;
    }

    onSendMessage(trimmedMessage);
    setNewMessage("");
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View
      style={[
        styles.messageBubble,
        item.fromMe ? styles.myMessage : styles.theirMessage,
      ]}
    >
      <Text
        style={[
          styles.messageText,
          item.fromMe ? styles.myMessageText : styles.theirMessageText,
        ]}
      >
        {item.text}
      </Text>

      <Text style={[styles.time, item.fromMe ? styles.myTime : styles.theirTime]}>
        {item.time}
      </Text>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Pressable onPress={onBack}>
        <Text style={styles.backText}>← Back to Contacts</Text>
      </Pressable>

      <View style={styles.profileBox}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarEmoji}>{contact.avatarEmoji}</Text>
        </View>

        <View>
          <Text style={styles.name}>{contact.name}</Text>
          <Text style={styles.role}>{contact.role}</Text>
        </View>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search stored messages..."
        value={searchText}
        onChangeText={setSearchText}
      />

      <Text style={styles.resultText}>
        {filteredMessages.length} message(s) found
      </Text>

      <FlatList
        data={filteredMessages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.messageList}
      />

      <View style={styles.inputBar}>
        <TextInput
          style={styles.messageInput}
          placeholder="Type a new message..."
          value={newMessage}
          onChangeText={setNewMessage}
        />

        <Pressable style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.sendButtonText}>Send</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#EAF2F8",
  },
  backText: {
    color: "#007AFF",
    fontSize: 16,
    marginBottom: 14,
    marginTop: 8,
  },
  profileBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 22,
    marginBottom: 16,
  },
  avatarCircle: {
    width: 66,
    height: 66,
    borderRadius: 33,
    marginRight: 14,
    backgroundColor: "#FDEBC8",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarEmoji: {
    fontSize: 36,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#023047",
  },
  role: {
    fontSize: 14,
    color: "#777777",
    marginTop: 4,
  },
  searchInput: {
    backgroundColor: "#ffffff",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 18,
    fontSize: 15,
    marginBottom: 8,
  },
  resultText: {
    color: "#666666",
    marginBottom: 10,
    fontSize: 13,
  },
  messageList: {
    paddingBottom: 16,
  },
  messageBubble: {
    maxWidth: "78%",
    padding: 14,
    borderRadius: 18,
    marginBottom: 12,
  },
  myMessage: {
    backgroundColor: "#219EBC",
    alignSelf: "flex-end",
    borderBottomRightRadius: 4,
  },
  theirMessage: {
    backgroundColor: "#ffffff",
    alignSelf: "flex-start",
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 21,
  },
  myMessageText: {
    color: "#ffffff",
  },
  theirMessageText: {
    color: "#222222",
  },
  time: {
    fontSize: 11,
    marginTop: 6,
    alignSelf: "flex-end",
  },
  myTime: {
    color: "#D8F3FF",
  },
  theirTime: {
    color: "#888888",
  },
  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 8,
  },
  messageInput: {
    flex: 1,
    paddingHorizontal: 12,
    fontSize: 15,
  },
  sendButton: {
    backgroundColor: "#FB8500",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 18,
  },
  sendButtonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
});