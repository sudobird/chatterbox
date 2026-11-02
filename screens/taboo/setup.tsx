import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useTaboo } from '../../context/taboo/taboo-context';
import { useTypedNavigation } from '../../utils/use-navigation';
import { useTheme, type MD3Theme } from 'react-native-paper';

const TIMER_OPTIONS = [10, 60];
const ROUND_OPTIONS = [1, 2, 3, 5];

const TabooSetupScreen = () => {
  const navigation = useTypedNavigation();
  const theme = useTheme();

  const styles = React.useMemo(() => createStyles(theme), [theme]);

  const {
    setTeams,
    timerDuration,
    setTimerDuration,
    roundsToPlay,
    setRoundsToPlay,
    setIsPlaying,
    resetGame,
  } = useTaboo();

  const [teamA, setTeamA] = useState('Team A');
  const [teamB, setTeamB] = useState('Team B');

  const startGame = () => {
    resetGame();
    setTeams([teamA || 'Team A', teamB || 'Team B']);
    setIsPlaying(true);
    navigation.navigate('TabooReady');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TABOO</Text>

      {/* Timer */}
      <Text style={styles.sectionTitle}>Round Timer</Text>
      <View style={styles.row}>
        {TIMER_OPTIONS.map(option => {
          const selected = timerDuration === option;
          return (
            <TouchableOpacity
              key={option}
              style={[
                styles.timerButton,
                selected && styles.timerButtonSelected,
              ]}
              onPress={() => setTimerDuration(option)}
            >
              <Text
                style={[
                  styles.timerText,
                  selected && styles.timerTextSelected,
                ]}
              >
                {option}s
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Rounds */}
      <Text style={styles.sectionTitle}>Rounds</Text>
      <View style={styles.row}>
        {ROUND_OPTIONS.map(option => {
          const selected = roundsToPlay === option;
          return (
            <TouchableOpacity
              key={option}
              style={[
                styles.timerButton,
                selected && styles.timerButtonSelected,
              ]}
              onPress={() => setRoundsToPlay(option)}
            >
              <Text
                style={[
                  styles.timerText,
                  selected && styles.timerTextSelected,
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Teams */}
      <Text style={styles.sectionTitle}>Teams</Text>

      <TextInput
        style={styles.input}
        value={teamA}
        onChangeText={setTeamA}
        placeholder="Team A"
        placeholderTextColor={theme.colors.onSurfaceVariant}
      />

      <TextInput
        style={styles.input}
        value={teamB}
        onChangeText={setTeamB}
        placeholder="Team B"
        placeholderTextColor={theme.colors.onSurfaceVariant}
      />

      {/* Start */}
      <TouchableOpacity style={styles.startButton} onPress={startGame}>
        <Text style={styles.startText}>Start Game</Text>
      </TouchableOpacity>
    </View>
  );
};

export default TabooSetupScreen;

const createStyles = (theme: MD3Theme) => StyleSheet.create({
  /* eslint-disable react-native/no-unused-styles */
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: 24,
    justifyContent: 'center' as const,
  },
  title: {
    fontSize: 42,
    fontWeight: '700' as const,
    textAlign: 'center' as const,
    marginBottom: 32,
    color: theme.colors.onBackground,
  },
  sectionTitle: {
    fontSize: 16,
    marginBottom: 8,
    marginTop: 16,
    color: theme.colors.onBackground,
  },
  row: {
    flexDirection: 'row' as const,
    gap: 12,
  },
  timerButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.outline,
  },
  timerButtonSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  timerText: {
    fontSize: 16,
    color: theme.colors.onSurface,
  },
  timerTextSelected: {
    color: theme.colors.onPrimary,
    fontWeight: '600' as const,
  },
  input: {
    height: 48,
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.outline,
    marginTop: 12,
    color: theme.colors.onSurface,
  },
  startButton: {
    marginTop: 32,
    paddingVertical: 14,
    borderRadius: 10,
    backgroundColor: theme.colors.primary,
    alignItems: 'center' as const,
  },
  startText: {
    color: theme.colors.onPrimary,
    fontSize: 18,
    fontWeight: '600' as const,
  },
  /* eslint-enable react-native/no-unused-styles */
});
