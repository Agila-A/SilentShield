import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, TextInput, StyleSheet } from 'react-native';

export function TrustedContactsScreen({ onBack }) {
  const [contacts, setContacts] = useState([
    { id: '1', name: 'Sarah Williams', phone: '+1 (555) 123-4567' },
    { id: '2', name: 'Jessica Martinez', phone: '+1 (555) 987-6543' },
    { id: '3', name: 'Crisis Hotline', phone: '1-800-799-7233' },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');

  const handleAddContact = () => {
    if (newName.trim() && newPhone.trim()) {
      setContacts([
        ...contacts,
        {
          id: Date.now().toString(),
          name: newName,
          phone: newPhone,
        },
      ]);
      setNewName('');
      setNewPhone('');
      setShowAddForm(false);
    }
  };

  const handleDeleteContact = (id) => {
    setContacts(contacts.filter((c) => c.id !== id));
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Pressable
            onPress={onBack}
            style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
          >
            <Text style={styles.backIcon}>←</Text>
          </Pressable>
          <Text style={styles.title}>Trusted Contacts</Text>
        </View>
        <Text style={styles.subtitle}>People who receive alerts</Text>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Contacts List */}
        {contacts.map((contact) => (
          <View key={contact.id} style={styles.contactCard}>
            <View style={styles.contactInfo}>
              <Text style={styles.contactName}>{contact.name}</Text>
              <Text style={styles.contactPhone}>{contact.phone}</Text>
            </View>
            <View style={styles.contactActions}>
              <Pressable
                style={({ pressed }) => [styles.iconButton, pressed && styles.iconButtonPressed]}
              >
                <Text style={styles.editIcon}>✏️</Text>
              </Pressable>
              <Pressable
                onPress={() => handleDeleteContact(contact.id)}
                style={({ pressed }) => [styles.iconButton, pressed && styles.iconButtonPressed]}
              >
                <Text style={styles.deleteIcon}>🗑️</Text>
              </Pressable>
            </View>
          </View>
        ))}

        {/* Add Contact Form */}
        {showAddForm && (
          <View style={styles.addForm}>
            <TextInput
              placeholder="Name"
              placeholderTextColor="#9CA3AF"
              value={newName}
              onChangeText={setNewName}
              style={styles.input}
            />
            <TextInput
              placeholder="Phone Number"
              placeholderTextColor="#9CA3AF"
              value={newPhone}
              onChangeText={setNewPhone}
              keyboardType="phone-pad"
              style={styles.input}
            />
            <View style={styles.formButtons}>
              <Pressable
                onPress={() => {
                  setShowAddForm(false);
                  setNewName('');
                  setNewPhone('');
                }}
                style={({ pressed }) => [styles.cancelButton, pressed && styles.buttonPressed]}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </Pressable>
              <Pressable
                onPress={handleAddContact}
                style={({ pressed }) => [styles.addButton, pressed && styles.buttonPressed]}
              >
                <Text style={styles.addButtonText}>Add</Text>
              </Pressable>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Add Button */}
      {!showAddForm && (
        <View style={styles.footer}>
          <Pressable
            onPress={() => setShowAddForm(true)}
            style={({ pressed }) => [styles.newContactButton, pressed && styles.buttonPressed]}
          >
            <Text style={styles.plusIcon}>+</Text>
            <Text style={styles.newContactButtonText}>Add New Contact</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 8,
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  backButtonPressed: {
    opacity: 0.5,
  },
  backIcon: {
    fontSize: 24,
    color: '#111111',
  },
  title: {
    fontSize: 28,
    color: '#111111',
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginLeft: 40,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 24,
    paddingBottom: 16,
  },
  contactCard: {
    backgroundColor: '#F2F2F2',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    color: '#111111',
    fontWeight: '500',
    marginBottom: 4,
  },
  contactPhone: {
    fontSize: 14,
    color: '#6B7280',
  },
  contactActions: {
    flexDirection: 'row',
    gap: 12,
    marginLeft: 16,
  },
  iconButton: {
    padding: 8,
  },
  iconButtonPressed: {
    opacity: 0.5,
  },
  editIcon: {
    fontSize: 20,
  },
  deleteIcon: {
    fontSize: 20,
  },
  addForm: {
    backgroundColor: '#F2F2F2',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#111111',
    marginBottom: 12,
  },
  formButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
  },
  addButton: {
    flex: 1,
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  buttonPressed: {
    opacity: 0.7,
  },
  footer: {
    padding: 24,
  },
  newContactButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  plusIcon: {
    fontSize: 24,
    color: '#FFFFFF',
  },
  newContactButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
  },
});
