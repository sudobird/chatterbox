import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Text, useTheme } from 'react-native-paper';
import * as Haptics from 'expo-haptics';
import SafeContainer from 'components/safe-container';
import AppHeader from 'components/app-header';
import GoBack from 'components/go-back';
import { useTypedNavigation } from '../utils/use-navigation';
import { useGame } from '../context/game';
import { TMode } from 'config/types';
import { SCREENS } from 'config/constants';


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
    <SafeContainer>
      <AppHeader>
        <GoBack />
        <Text variant="titleLarge">Choose Mode</Text>
        <View />
      </AppHeader>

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
                    ? theme.colors.secondary
                    : theme.colors.background
                },
              ]}
            >
              <Card.Content style={styles.content}>
                <Text variant="headlineSmall">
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
    </SafeContainer>
  );
}

const styles = StyleSheet.create({
  list: { gap: 12, marginTop: 8, flex: 1, justifyContent: 'center' },
  card: {
    borderRadius: 18,
    borderWidth: 0,
  },
  content: { gap: 4, paddingVertical: 16 },
});
