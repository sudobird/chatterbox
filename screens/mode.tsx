import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Text, useTheme } from 'react-native-paper';
import * as Haptics from 'expo-haptics';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTypedNavigation } from '../utils/use-navigation';
import { useGame } from '../context/game';
import { TMode } from 'config/types';
import { SCREENS } from 'config/constants';
import { withAlpha } from 'utils/common';


const copy: Record<TMode, { title: string; emoji: string; blurb: string }> = {
  ROAST: { title: 'Roast Roulette', emoji: '😈', blurb: 'Savage, silly & awkward prompts. Roast with love.' },
  DILEMMA: { title: 'Decision Dilemma', emoji: '🤔', blurb: 'Two tough choices. Pick a side and defend it.' },
};

export default function ModesScreen() {
  const theme = useTheme();
  const nav = useTypedNavigation();
  const { mode, setMode } = useGame();

  const select = (m: TMode) => {
    setMode(m);
    Haptics.selectionAsync();
    nav.navigate(SCREENS.HOME);
  };

  return (
    <SafeAreaView
      edges={['top', 'right', 'left', 'bottom']}
      style={[styles.safe, { backgroundColor: theme.colors.background }]}
    >
      <Text variant="headlineMedium" style={styles.header}>
        Choose a Mode
      </Text>

      <View style={styles.list}>
        {(['ROAST', 'DILEMMA'] as TMode[]).map((m) => {
          const active = mode === m;
          return (
            <Card
              key={m}
              mode="elevated"
              onPress={() => select(m)}
              style={[
                styles.card,
                {
                  backgroundColor: active
                    ? withAlpha(theme.colors.secondary, 0.08)
                    : theme.colors.background,
                  borderColor: active ? theme.colors.primary : 'rgba(0,0,0,0.06)',
                },
              ]}
              elevation={active ? 3 : 1}
            >
              <Card.Content style={styles.content}>
                <Text variant="headlineSmall" >
                  {copy[m].emoji} {copy[m].title}
                </Text>
                <Text style={{ opacity: 0.7, marginTop: 6 }}>
                  {copy[m].blurb}
                </Text>
              </Card.Content>
            </Card>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, padding: 20, paddingTop: 30 },
  header: { textAlign: 'center', marginBottom: 8 },
  list: { gap: 12, marginTop: 8, flex: 1, justifyContent: 'center' },
  card: {
    borderRadius: 18,
    borderWidth: 1.5,
  },
  content: { gap: 4, paddingVertical: 16 },
});
