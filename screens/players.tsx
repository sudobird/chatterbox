// screens/players.tsx
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, ScrollView, TextInput as RNTextInput, Platform, TouchableOpacity } from 'react-native';
import { TextInput, Text, useTheme, Button } from 'react-native-paper';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTypedNavigation } from '../utils/use-navigation';
import { useGame } from '../context/game';
import SafeContainer from 'components/safe-container';
import AppHeader from 'components/app-header';
import GoBack from 'components/go-back';
import TouchIcon from 'components/touch-icon';


export default function PlayersScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const nav = useTypedNavigation();
  const { players: gamePlayers, setPlayers: setGamePlayers } = useGame();
  const [players, setPlayers] = useState<string[]>(gamePlayers || []);

  const scrollRef = useRef<ScrollView>(null);
  const inputRefs = useRef<Array<RNTextInput | null>>([]);
  const [focused, setFocused] = useState<number | null>(null);

  const addPlayer = () => setPlayers([...(players ?? []), '']);

  const updatePlayer = (i: number, name: string) => {
    const next = [...players];
    next[i] = name;
    setPlayers(next);
  };

  const removePlayer = (i: number) => {
    const next = players.filter((_: string, idx: number) => idx !== i);
    setPlayers(next);
    setGamePlayers(getFinalList(next));
    setFocused(null);
  };

  const getFinalList = (items) => {
    // 1) trim  2) drop empties  3) dedupe (case-insensitive)  4) keep first occurrence order
    const seen = new Set<string>();
    const next: string[] = [];

    for (const raw of items) {
      const t = raw.trim();
      if (!t) continue;
      const key = t.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      next.push(t);
    }
    return next;
  }

  const handleDone = () => {
    const next = getFinalList(players);
    setGamePlayers(next);
    nav.navigate('Home');
  };

  // Autofocus & scroll to the new field
  useEffect(() => {
    const i = players.length - 1;
    if (i >= 0 && players[i] === '') {
      requestAnimationFrame(() => {
        inputRefs.current[i]?.focus?.();
        scrollRef.current?.scrollToEnd({ animated: true });
      });
    }
  }, [players.length]);

  const showDone = players.length > 0;
  const hasAtLeastOneName = players.some((p: string) => p.trim().length > 0);


  return (
    <SafeContainer>

      <AppHeader>
        <GoBack />
        <Text variant="titleLarge">Players</Text>
        <TouchIcon onPress={addPlayer}
          style={{ borderRadius: 50, backgroundColor: theme.colors.tertiary }}
          iconSource='plus' iconColor={theme.colors.background} size={20} />
      </AppHeader>

      <ScrollView
        ref={scrollRef}
        style={{ flex: 1 }}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        // iOS: automatically shifts ScrollView insets for keyboard
        automaticallyAdjustKeyboardInsets={true}
        // Android still benefits from extra bottom padding, but it's fine cross‑platform
        contentInset={{ bottom: 12 }}
        showsVerticalScrollIndicator={false}
      >
        {players.length === 0 ? (
          <TouchableOpacity onPress={addPlayer}>
            <Text style={styles.empty}>Tap + to add your first player</Text>
          </TouchableOpacity>
        ) : (
          players.map((name: string, idx: number) => (
            <View key={`${idx}`} style={{ paddingVertical: 6 }}>
              <View style={styles.row}>
                <TextInput
                  ref={(r) => {
                    inputRefs.current[idx] = r as unknown as RNTextInput;
                  }}
                  mode="outlined"
                  value={name}
                  onChangeText={(t) => updatePlayer(idx, t)}
                  onFocus={() => {
                    setFocused(idx);
                    // ensure visibility when keyboard is open
                    setTimeout(() => {
                      scrollRef.current?.scrollTo({ y: Math.max(0, idx * 64 - 24), animated: true });
                    }, 50);
                  }}
                  onBlur={() => setFocused(null)}
                  dense
                  style={styles.input}
                  outlineStyle={{
                    borderRadius: 12,
                    borderWidth: focused === idx ? 2 : 1,
                  }}
                  theme={{
                    colors: {
                      outline: 'rgba(0,0,0,0.22)',
                      primary: theme.colors.primary,
                    },
                  }}
                  right={<TextInput.Affix text="" />}
                />
                <TouchIcon onPress={() => removePlayer(idx)}
                  style={{ borderRadius: 50, backgroundColor: theme.colors.primary }}
                  iconSource='minus' iconColor={theme.colors.background} size={20} />
              </View>

            </View>
          ))
        )}
        {
          showDone &&
          <SafeAreaView edges={['bottom']} style={{ padding: 16, alignItems: 'center' }}>
            <Button
              mode="contained"
              onPress={handleDone}
              disabled={!hasAtLeastOneName}
              style={{
                borderRadius: 12, width: '50%',
                backgroundColor: hasAtLeastOneName ? theme.colors.secondary : theme.colors.surfaceDisabled,
              }}
              labelStyle={{
                color: hasAtLeastOneName
                  ? theme.colors.onSecondary
                  : theme.colors.onSurfaceDisabled,
              }}
              contentStyle={{ paddingVertical: 6 }}
            >
              Done
            </Button>
          </SafeAreaView>
        }
      </ScrollView>

      {/* iOS keyboard avoidance fallback if needed */}
      {Platform.OS === 'ios' && <View style={{ height: insets.bottom }} />}
    </SafeContainer>
  );
}

const styles = StyleSheet.create({
  list: { paddingTop: 12, paddingBottom: 24 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  input: { flex: 1, fontSize: 16 },
  empty: { textAlign: 'center', opacity: 0.6, marginTop: 24 },
});
