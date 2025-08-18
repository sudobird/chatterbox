import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Linking
} from 'react-native';
import { Button, useTheme, Text, IconButton, Portal, Modal } from 'react-native-paper';
import * as Haptics from 'expo-haptics';

const SUPPORT_URL = 'https://buymeacoffee.com/sudobird'; // TODO: replace

export default function HomeFooter() {
  const theme = useTheme();
  const [showInfo, setShowInfo] = useState(false);
  const [showCoffee, setShowCoffee] = useState(false);

  const openSupport = async () => {
    await Haptics.selectionAsync();
    setShowCoffee(false);
    Linking.openURL(SUPPORT_URL);
  };

  return (
    <>
      <View style={styles.fabRow} >
        {/* Info (bottom-left) */}
        < IconButton
          icon="information-outline"
          size={22}
          style={
            [
              styles.fabCircle,
              { backgroundColor: theme.colors.secondary, borderColor: '#00000010', borderWidth: 1 },
            ]}
          onPress={() => { Haptics.selectionAsync(); setShowInfo(true); }}
          accessibilityLabel="How to play"
        />
        {/* Coffee (bottom-right) */}
        {/* < IconButton
          icon="coffee"
          size={22}
          style={
            [
              styles.fabCircle,
              { backgroundColor: theme.colors.secondary },
            ]}
          iconColor={theme.colors.onSecondary}
          onPress={() => { Haptics.selectionAsync(); setShowCoffee(true); }}
          accessibilityLabel="Support us"
        /> */}
      </View >

      {/* Info Modal */}
      <Portal>
        <Modal visible={showInfo} onDismiss={() => setShowInfo(false)} contentContainerStyle={[styles.modal, { backgroundColor: theme.colors.surface }]}>
          <Text style={{ color: theme.colors.primary }} variant='titleLarge'>How to Play</Text>
          <View style={{ height: 8 }} />

          <Text variant='titleMedium'>😈 Roast Roulette</Text>
          <Text style={styles.modalPoint}>• Add all players once</Text>
          <Text style={styles.modalPoint}>• Each prompt randomly picks a hot seat player.</Text>
          <Text style={styles.modalPoint}>• Read the roast out loud and have fun. Keep it light-hearted.</Text>
          <Text style={styles.modalPoint}>• Tap “Next” to spin a new prompt and player.</Text>
          <Text style={styles.modalPoint}>• Change language / prompt types from settings inside the game.</Text>

          <View style={{ height: 12 }} />
          <Text variant='titleMedium'>🤔 Decision Dilemma</Text>
          <Text style={styles.modalPoint}>• Each dilemma presents two thought-provoking choices.</Text>
          <Text style={styles.modalPoint}>• Discuss, debate, and explain your reasoning to the group.</Text>
          <Text style={styles.modalPoint}>• There’s no timer — the fun is in the conversation.</Text>

          <View style={{ height: 12 }} />
          <Text style={{ color: theme.colors.primary }} variant='titleLarge'>Why We Made This</Text>
          <View style={{ height: 8 }} />
          <Text style={styles.modalBody}>
            Chatterbox is about sparking real conversations and laughter — not keeping you glued to a screen.
            We built it with no ads, no purchases, and no distractions, so you can enjoy genuine banter and meaningful debates with your friends.
          </Text>

          <View style={{ height: 16 }} />

          <Button mode="contained" onPress={() => setShowInfo(false)}>Got it</Button>
        </Modal>
      </Portal>

      {/* Coffee Modal */}
      <Portal>
        <Modal visible={showCoffee} onDismiss={() => setShowCoffee(false)} contentContainerStyle={[styles.modal, { backgroundColor: theme.colors.surface }]}>
          <View style={{ alignItems: 'center', marginBottom: 8 }}>
            <IconButton
              icon="coffee"
              size={28}
              style={{ backgroundColor: theme.colors.secondary }}
              iconColor={theme.colors.onSecondary}
            />
          </View>
          <Text style={{ color: theme.colors.primary, textAlign: 'center' }} variant='titleLarge'>Buy us a coffee?</Text>
          <View style={{ height: 8 }} />
          <Text style={[styles.modalBody, { textAlign: 'center' }]}>
            If you’re enjoying Chatterbox, a coffee keeps the prompts brewing ☕
          </Text>
          <View style={{ height: 16 }} />
          <View style={{ flexDirection: 'row', gap: 8, justifyContent: 'center' }}>
            <Button mode="outlined" onPress={() => setShowCoffee(false)}>Maybe later</Button>
            <Button mode="contained" onPress={openSupport}>Sure!</Button>
          </View>
        </Modal>
      </Portal>
    </>
  )
}

const styles = StyleSheet.create({
  fabRow: {
    position: 'relative',
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    // borderWidth: 1
  },
  fabCircle: {
    borderRadius: 24,
    elevation: 2,
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  // modals
  modal: {
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 18,
  },
  modalPoint: {
    fontSize: 14,
    lineHeight: 20,
  },
  modalBody: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.8,
  },
});