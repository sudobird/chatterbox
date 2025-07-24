import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TextInput,
} from 'react-native';
import { useGame } from '../context/game';
import { Button } from './button';

export const HotSeatSelec = ({ onClose }: { onClose: () => void }) => {
  const { hotSeatName, setHotSeatName } = useGame();
  const [tempName, setTempName] = useState(hotSeatName);

  useEffect(() => {
    setTempName(hotSeatName);
  }, [hotSeatName]);

  const confirmNameChange = () => {
    if (tempName.trim()) {
      setHotSeatName(tempName.trim());
      onClose();
    }
  };

  return (
    <Modal
      visible={true}
      transparent
      animationType="fade"
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Change Hot Seat 🔥</Text>
          <TextInput
            value={tempName}
            onChangeText={setTempName}
            placeholder="Enter new name"
            style={styles.input}
          />

          <Button label="Set" onPress={confirmNameChange} />
        </View>
      </View>
    </Modal>
  )
}


const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: '#000000aa',
    justifyContent: 'center',
    padding: 24,
  },
  modalContainer: {
    backgroundColor: 'white',
    padding: 24,
    borderRadius: 10,
  },
  modalTitle: {
    fontSize: 20,
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  }
});
