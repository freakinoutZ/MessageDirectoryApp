import React, { useMemo, useState } from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import GroupDirectoryScreen from "./screens/GroupDirectoryScreen";
import ContactListScreen from "./screens/ContactListScreen";
import MessageScreen from "./screens/MessageScreen";
import {
  ContactGroup,
  initialContactGroups,
  Message,
} from "./data/directoryData";

export default function App() {
  const [groups, setGroups] = useState<ContactGroup[]>(initialContactGroups);
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [selectedContactId, setSelectedContactId] = useState<string | null>(
    null
  );

  const selectedGroup = useMemo(() => {
    return groups.find((group) => group.id === selectedGroupId) ?? null;
  }, [groups, selectedGroupId]);

  const selectedContact = useMemo(() => {
    return (
      selectedGroup?.contacts.find(
        (contact) => contact.id === selectedContactId
      ) ?? null
    );
  }, [selectedGroup, selectedContactId]);

  const goBackToGroups = () => {
    setSelectedGroupId(null);
    setSelectedContactId(null);
  };

  const goBackToContacts = () => {
    setSelectedContactId(null);
  };

  const getCurrentTime = () => {
    const now = new Date();

    return now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const addMessageToContact = (messageText: string) => {
    if (!selectedGroupId || !selectedContactId) {
      return;
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      time: getCurrentTime(),
      fromMe: true,
    };

    setGroups((currentGroups) =>
      currentGroups.map((group) => {
        if (group.id !== selectedGroupId) {
          return group;
        }

        return {
          ...group,
          contacts: group.contacts.map((contact) => {
            if (contact.id !== selectedContactId) {
              return contact;
            }

            return {
              ...contact,
              messages: [...contact.messages, newMessage],
            };
          }),
        };
      })
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {!selectedGroup && (
        <GroupDirectoryScreen
          groups={groups}
          onSelectGroup={setSelectedGroupId}
        />
      )}

      {selectedGroup && !selectedContact && (
        <ContactListScreen
          group={selectedGroup}
          onSelectContact={setSelectedContactId}
          onBack={goBackToGroups}
        />
      )}

      {selectedContact && (
        <MessageScreen
          contact={selectedContact}
          onBack={goBackToContacts}
          onSendMessage={addMessageToContact}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});