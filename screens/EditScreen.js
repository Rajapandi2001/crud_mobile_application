import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@persons_data';

const GenderOption = ({ label, icon, selected, onPress }) => (
  <TouchableOpacity
    style={[styles.genderOption, selected && styles.genderOptionSelected]}
    onPress={onPress}
    activeOpacity={0.8}
    accessibilityLabel={`Select gender ${label}`}
  >
    <Text style={styles.genderIcon}>{icon}</Text>
    <Text style={[styles.genderLabel, selected && styles.genderLabelSelected]}>
      {label}
    </Text>
    {selected && (
      <View style={styles.genderCheck}>
        <Text style={styles.genderCheckText}>✓</Text>
      </View>
    )}
  </TouchableOpacity>
);

export default function EditScreen({ route, navigation }) {
  const { person } = route.params;

  const [name, setName] = useState(person.name);
  const [gender, setGender] = useState(person.gender);
  const [nameError, setNameError] = useState('');
  const [genderError, setGenderError] = useState('');

  const validate = () => {
    let valid = true;
    if (!name.trim()) {
      setNameError('Name is required.');
      valid = false;
    } else if (name.trim().length < 2) {
      setNameError('Name must be at least 2 characters.');
      valid = false;
    } else {
      setNameError('');
    }

    if (!gender) {
      setGenderError('Please select a gender.');
      valid = false;
    } else {
      setGenderError('');
    }

    return valid;
  };

  const handleUpdate = async () => {
    if (!validate()) return;

    try {
      const existing = await AsyncStorage.getItem(STORAGE_KEY);
      const persons = existing ? JSON.parse(existing) : [];
      const updated = persons.map((p) =>
        p.id === person.id
          ? { ...p, name: name.trim(), gender, updatedAt: new Date().toISOString() }
          : p
      );
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      Alert.alert('Updated!', `"${name.trim()}" has been updated.`, [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (e) {
      Alert.alert('Error', 'Failed to update. Please try again.');
    }
  };

  const hasChanges = name.trim() !== person.name || gender !== person.gender;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.headerCard}>
          <View style={[styles.avatarLarge, { backgroundColor: person.gender === 'Male' ? '#4f46e5' : '#db2777' }]}>
            <Text style={styles.avatarText}>
              {person.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)}
            </Text>
          </View>
          <Text style={styles.headerTitle}>Edit Record</Text>
          <Text style={styles.headerSubtitle}>Update {person.name}'s details</Text>
        </View>

        {/* Name Field */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Full Name</Text>
          <View style={[styles.inputWrapper, nameError ? styles.inputError : null]}>
            <Text style={styles.inputIcon}>✍️</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter full name..."
              placeholderTextColor="#5a5a7a"
              value={name}
              onChangeText={(text) => {
                setName(text);
                if (nameError) setNameError('');
              }}
              autoCapitalize="words"
              returnKeyType="done"
              accessibilityLabel="Edit name input"
            />
          </View>
          {nameError ? <Text style={styles.errorText}>⚠ {nameError}</Text> : null}
        </View>

        {/* Gender Field */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Gender</Text>
          <View style={styles.genderRow}>
            <GenderOption
              label="Male"
              icon="♂"
              selected={gender === 'Male'}
              onPress={() => {
                setGender('Male');
                if (genderError) setGenderError('');
              }}
            />
            <GenderOption
              label="Female"
              icon="♀"
              selected={gender === 'Female'}
              onPress={() => {
                setGender('Female');
                if (genderError) setGenderError('');
              }}
            />
          </View>
          {genderError ? <Text style={styles.errorText}>⚠ {genderError}</Text> : null}
        </View>

        {/* Changes indicator */}
        {hasChanges && (
          <View style={styles.changesBanner}>
            <Text style={styles.changesBannerText}>📝 You have unsaved changes</Text>
          </View>
        )}

        {/* Update Button */}
        <TouchableOpacity
          style={[styles.updateBtn, !hasChanges && styles.updateBtnDisabled]}
          onPress={handleUpdate}
          activeOpacity={0.85}
          disabled={!hasChanges}
          accessibilityLabel="Update person"
        >
          <Text style={styles.updateBtnText}>✅  Update Record</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
          accessibilityLabel="Cancel edit"
        >
          <Text style={styles.cancelBtnText}>Cancel</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f23',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  headerCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 28,
    borderWidth: 1,
    borderColor: '#2d2d4e',
  },
  avatarLarge: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 26,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#e0e0ff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#8b8bb5',
  },
  fieldGroup: {
    marginBottom: 22,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#a78bfa',
    marginBottom: 10,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#2d2d4e',
    paddingHorizontal: 14,
    height: 54,
  },
  inputError: {
    borderColor: '#ef4444',
  },
  inputIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#e0e0ff',
    height: '100%',
  },
  errorText: {
    color: '#ef4444',
    fontSize: 13,
    marginTop: 6,
    marginLeft: 4,
  },
  genderRow: {
    flexDirection: 'row',
    gap: 12,
  },
  genderOption: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#2d2d4e',
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  genderOptionSelected: {
    borderColor: '#4f46e5',
    backgroundColor: 'rgba(79,70,229,0.18)',
  },
  genderIcon: {
    fontSize: 28,
    marginBottom: 6,
    color: '#e0e0ff',
  },
  genderLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#8b8bb5',
  },
  genderLabelSelected: {
    color: '#a78bfa',
  },
  genderCheck: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#4f46e5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  genderCheckText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  changesBanner: {
    backgroundColor: 'rgba(167,139,250,0.12)',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(167,139,250,0.3)',
  },
  changesBannerText: {
    color: '#a78bfa',
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
  },
  updateBtn: {
    backgroundColor: '#059669',
    borderRadius: 16,
    paddingVertical: 17,
    alignItems: 'center',
    marginTop: 4,
    shadowColor: '#059669',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 8,
  },
  updateBtnDisabled: {
    backgroundColor: '#1f2937',
    shadowOpacity: 0,
    elevation: 0,
  },
  updateBtnText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  cancelBtn: {
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  cancelBtnText: {
    color: '#8b8bb5',
    fontSize: 15,
    fontWeight: '500',
  },
});
