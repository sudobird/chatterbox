import React, { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { SCREENS } from '../config/constants';
import AppHeader from 'components/app-header';
import GoBack from 'components/go-back';
import TouchIcon from 'components/touch-icon';
import SafeContainer from 'components/safe-container';
import { PromptCard } from '../components/prompt-card';
import { useGame } from '../context/game';
import { getPrompts } from '../utils/get-prompts';
import { TPrompt } from '../config/types';
import { useTypedNavigation } from '../utils/use-navigation';
import { pickRandomIdx } from 'utils/common';




export default function RoastRouletteScreen() {
  const nav = useTypedNavigation();

  const { players = [], language, moods, promptTypes } = useGame();

  const prompts = useMemo(() => getPrompts(language, moods, promptTypes), [language, moods, promptTypes]);

  const [currentPrompt, setCurrentPrompt] = useState<TPrompt | null>(null);
  const [currentPlayerIdx, setCurrentPlayerIdx] = useState<number | null>(null);

  const lastPlayerIdxRef = useRef<number | null>(null);

  const roll = () => {
    // prompt
    if (prompts.length > 0) {
      const pi = Math.floor(Math.random() * prompts.length);
      setCurrentPrompt(prompts[pi]);
    } else {
      setCurrentPrompt(null);
    }
    // player
    if (players.length > 0) {
      const idx = pickRandomIdx(players.length, lastPlayerIdxRef.current);
      setCurrentPlayerIdx(idx);
      lastPlayerIdxRef.current = idx;
    } else {
      setCurrentPlayerIdx(null);
    }
  };

  useEffect(() => {
    roll();
  }, []);

  // Reroll player if the players list changes (added/removed) to keep it valid
  useEffect(() => {
    if (!players?.length) {
      setCurrentPlayerIdx(null);
      return;
    }
    if (currentPlayerIdx == null || currentPlayerIdx >= players.length) {
      const idx = pickRandomIdx(players.length, null);
      setCurrentPlayerIdx(idx);
      lastPlayerIdxRef.current = idx;
    }
  }, [players]);

  const next = () => {
    roll();
  };

  const currentPlayer = currentPlayerIdx != null ? players[currentPlayerIdx] : '';

  // Empty states
  const noPlayers = !players || players.length === 0;
  const noPrompts = !currentPrompt;

  return (
    <SafeContainer>

      <AppHeader>
        <GoBack />
        <Text variant="titleLarge">Roast Roulette</Text>
        <TouchIcon onPress={() => nav.navigate(SCREENS.ROAST_ROULETTE_SETTINGS)} iconSource='cog' />
      </AppHeader>

      {/* Content */}
      <View style={styles.content}>
        {noPlayers ? (
          <View style={styles.centerBox}>
            <Text style={{ textAlign: 'center', marginBottom: 12 }}>
              Add at least one player to start roasting!
            </Text>
            <Button
              mode="contained"
              onPress={() => nav.navigate(SCREENS.PLAYERS)}
              style={{ borderRadius: 12 }}
              contentStyle={{ paddingVertical: 6, paddingHorizontal: 16 }}
            >
              Add Players
            </Button>
          </View>
        ) : noPrompts ? (
          <Text style={styles.emptyText}>
            oopsy! No prompts! Close the app and talk! 💁
          </Text>
        ) : (
          // Your existing PromptCard (kept as-is) — pass selected player
          <View style={{ paddingHorizontal: 20 }}>
            <PromptCard prompt={currentPrompt} hotSeatName={currentPlayer} />
          </View>
        )}
      </View>

      {/* Bottom Next */}
      {!noPlayers && currentPrompt && (
        <Button
          mode="contained"
          onPress={next}
          style={{ borderRadius: 12, width: '80%', alignSelf: 'center' }}
          contentStyle={{ paddingVertical: 8 }}
          labelStyle={{ fontSize: 18 }}
        >
          Next
        </Button>
      )}
    </SafeContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  centerBox: { alignItems: 'center', paddingHorizontal: 24 },
  emptyText: { paddingHorizontal: 40, fontSize: 16, textAlign: 'center' },
});
