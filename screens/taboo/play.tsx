import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from 'react-native-paper';
import SafeContainer from '../../components/safe-container';
import AppHeader from '../../components/app-header';
import GoBack from '../../components/go-back';
import { useTaboo } from '../../context/taboo/taboo-context';
import { useTypedNavigation } from '../../utils/use-navigation';

const TabooPlayScreen = () => {
  const theme = useTheme();
  const navigation = useTypedNavigation();

  const {
    teams,
    currentTeamIndex,
    timerDuration,
    nextTeam,
    completeRound,
    currentCard,
    setCurrentCard,
    getNextCard,
    incrementScore,
    decrementScore,
    scores,
    skipsRemaining,
    useSkip,
  } = useTaboo();

  const [timeLeft, setTimeLeft] = useState(timerDuration);

  useEffect(() => {
    if (currentCard === null) {
      setCurrentCard(getNextCard());
    }
  }, [currentCard, setCurrentCard, getNextCard]);

  // reset timer when duration or team changes
  useEffect(() => {
    setTimeLeft(timerDuration);
  }, [timerDuration, currentTeamIndex]);

  // countdown: only update timeLeft in the interval (no context update inside setState)
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [currentTeamIndex]);

  // when timer hits 0, complete turn; if game over show Results, else next team and Ready
  useEffect(() => {
    if (timeLeft === 0) {
      const gameOver = completeRound();
      if (gameOver) {
        navigation.replace('TabooResults');
      } else {
        nextTeam();
        navigation.replace('TabooReady');
      }
    }
  }, [timeLeft, completeRound, nextTeam, navigation]);

  const handleCorrect = () => {
    incrementScore(currentTeamIndex);
    setCurrentCard(getNextCard());
  };

  const canSkip = skipsRemaining(currentTeamIndex) > 0;

  const handleSkip = () => {
    if (!canSkip) return;
    useSkip(currentTeamIndex);
    setCurrentCard(getNextCard());
  };

  const handleTaboo = () => {
    decrementScore(currentTeamIndex);
    setCurrentCard(getNextCard());
  };

  return (
    <SafeContainer paddingHorizontal={24}>
      <AppHeader>
        <GoBack />
        <Text
          style={[styles.headerTitle, { color: theme.colors.onBackground }]}
          numberOfLines={1}
        >
          Taboo
        </Text>
        <View style={styles.headerSpacer} />
      </AppHeader>

      <View style={styles.container}>
      {/* Scores */}
      <View style={styles.scoresRow}>
        {teams.map((name, i) => (
          <Text
            key={name}
            style={[
              styles.scoreText,
              { color: theme.colors.onBackground },
            ]}
          >
            {name}: {scores[i] ?? 0}
          </Text>
        ))}
      </View>

      {/* Team */}
      <Text
        style={[
          styles.teamText,
          { color: theme.colors.onBackground },
        ]}
      >
        {teams[currentTeamIndex]}
      </Text>

      {/* Timer */}
      <Text
        style={[
          styles.timerText,
          { color: theme.colors.primary },
        ]}
      >
        {timeLeft}s
      </Text>

      {/* Card */}
      <View
        style={[
          styles.card,
          { backgroundColor: theme.colors.surface },
        ]}
      >
        {currentCard === null ? (
          <Text
            style={[
              styles.word,
              { color: theme.colors.onSurfaceVariant },
            ]}
          >
            Loading…
          </Text>
        ) : (
          <>
            <Text
              style={[
                styles.word,
                { color: theme.colors.onSurface },
              ]}
            >
              {currentCard.word}
            </Text>

            {currentCard.forbidden.map(item => (
              <Text
                key={item}
                style={[
                  styles.forbidden,
                  { color: theme.colors.error },
                ]}
              >
                • {item}
              </Text>
            ))}
          </>
        )}
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={[
            styles.actionButton,
            {
              backgroundColor: canSkip
                ? theme.colors.error
                : theme.colors.surfaceDisabled,
            },
          ]}
          onPress={handleSkip}
          disabled={!canSkip}
        >
          <Text
            style={[
              styles.actionText,
              {
                color: canSkip
                  ? theme.colors.onError
                  : theme.colors.onSurfaceDisabled,
              },
            ]}
          >
            {canSkip
              ? `Skip (${skipsRemaining(currentTeamIndex)})`
              : 'No skips'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.actionButton,
            { backgroundColor: theme.colors.error },
          ]}
          onPress={handleTaboo}
        >
          <Text
            style={[
              styles.actionText,
              { color: theme.colors.onError },
            ]}
          >
            Taboo (-1)
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.actionButton,
            { backgroundColor: theme.colors.tertiary },
          ]}
          onPress={handleCorrect}
        >
          <Text
            style={[
              styles.actionText,
              { color: theme.colors.onTertiary ?? theme.colors.onSurface },
            ]}
          >
            Correct
          </Text>
        </TouchableOpacity>
      </View>
      </View>
    </SafeContainer>
  );
};

export default TabooPlayScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 16,
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  headerSpacer: {
    width: 40,
  },
  scoresRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  scoreText: {
    fontSize: 16,
    fontWeight: '600',
  },
  teamText: {
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
  },
  timerText: {
    fontSize: 48,
    fontWeight: '700',
    textAlign: 'center',
  },
  card: {
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  word: {
    fontSize: 36,
    fontWeight: '700',
    marginBottom: 16,
  },
  forbidden: {
    fontSize: 16,
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    gap: 16,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  actionText: {
    fontSize: 18,
    fontWeight: '600',
  },
});