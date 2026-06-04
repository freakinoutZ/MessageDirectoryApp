import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Contact } from "../data/directoryData";

type Props = {
  contact: Contact;
  onPress: () => void;
};

export default function ContactCard({ contact, onPress }: Props) {
  const lastMessage =
    contact.messages.length > 0
      ? contact.messages[contact.messages.length - 1].text
      : "No messages yet";

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.avatarCircle}>
        <Text style={styles.avatarEmoji}>{contact.avatarEmoji}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name}>{contact.name}</Text>
        <Text style={styles.role}>{contact.role}</Text>
        <Text style={styles.preview} numberOfLines={1}>
          {lastMessage}
        </Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 18,
    marginBottom: 12,
  },
  avatarCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    marginRight: 14,
    backgroundColor: "#EAF2F8",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarEmoji: {
    fontSize: 30,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222222",
  },
  role: {
    fontSize: 13,
    color: "#777777",
    marginTop: 2,
  },
  preview: {
    fontSize: 14,
    color: "#444444",
    marginTop: 6,
  },
  arrow: {
    fontSize: 32,
    color: "#999999",
  },
});