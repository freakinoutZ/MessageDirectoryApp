import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ContactGroup } from "../data/directoryData";

type Props = {
  group: ContactGroup;
  onPress: () => void;
};

export default function GroupCard({ group, onPress }: Props) {
  return (
    <Pressable
      style={[styles.card, { backgroundColor: group.color }]}
      onPress={onPress}
    >
      <Text style={styles.icon}>{group.icon}</Text>
      <Text style={styles.title}>{group.title}</Text>
      <Text style={styles.description}>{group.description}</Text>

      <View style={styles.badge}>
        <Text style={styles.badgeText}>
          {group.contacts.length} contacts
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "47%",
    padding: 18,
    borderRadius: 22,
    marginBottom: 16,
    minHeight: 170,
    justifyContent: "space-between",
  },
  icon: {
    fontSize: 38,
    marginBottom: 10,
  },
  title: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#ffffff",
  },
  description: {
    fontSize: 13,
    color: "#ffffff",
    marginTop: 6,
  },
  badge: {
    backgroundColor: "rgba(255,255,255,0.3)",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginTop: 12,
  },
  badgeText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 12,
  },
});