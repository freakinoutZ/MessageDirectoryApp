import React from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import ContactCard from "../components/ContactCard";
import { ContactGroup } from "../data/directoryData";

type Props = {
  group: ContactGroup;
  onSelectContact: (contactId: string) => void;
  onBack: () => void;
};

export default function ContactListScreen({
  group,
  onSelectContact,
  onBack,
}: Props) {
  return (
    <View style={styles.container}>
      <Pressable onPress={onBack}>
        <Text style={styles.backText}>← Back to Groups</Text>
      </Pressable>

      <View style={[styles.headerBox, { backgroundColor: group.color }]}>
        <Text style={styles.icon}>{group.icon}</Text>
        <View>
          <Text style={styles.title}>{group.title}</Text>
          <Text style={styles.description}>{group.description}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Contacts</Text>

      <FlatList
        data={group.contacts}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ContactCard
            contact={item}
            onPress={() => onSelectContact(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F4F7FB",
  },
  backText: {
    color: "#007AFF",
    fontSize: 16,
    marginBottom: 18,
    marginTop: 8,
  },
  headerBox: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderRadius: 24,
    marginBottom: 24,
  },
  icon: {
    fontSize: 42,
    marginRight: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#ffffff",
  },
  description: {
    color: "#ffffff",
    marginTop: 4,
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#023047",
    marginBottom: 14,
  },
});