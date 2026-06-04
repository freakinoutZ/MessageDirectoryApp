import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import GroupCard from "../components/GroupCard";
import { ContactGroup } from "../data/directoryData";

type Props = {
  groups: ContactGroup[];
  onSelectGroup: (groupId: string) => void;
};

export default function GroupDirectoryScreen({ groups, onSelectGroup }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.appTitle}>Message Directory</Text>
      <Text style={styles.subtitle}>
        Choose a group to view contacts and stored messages.
      </Text>

      <FlatList
        data={groups}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <GroupCard group={item} onPress={() => onSelectGroup(item.id)} />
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
  appTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#023047",
    marginTop: 12,
  },
  subtitle: {
    fontSize: 15,
    color: "#666666",
    marginTop: 8,
    marginBottom: 24,
  },
  row: {
    justifyContent: "space-between",
  },
});