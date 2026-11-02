import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from 'react-native-paper';
import SafeContainer from '../../components/safe-container';
import AppHeader from '../../components/app-header';
import GoBack from '../../components/go-back';
import { useTaboo } from '../../context/taboo/taboo-context';
import { useTypedNavigation } from '../../utils/use-navigation';

const TabooResultsScreen = () => {
  const theme = useTheme();
  const navigation = useTypedNavigation();
  const { teams, scores } = useTaboo();

  const maxScore = Math.max(...scores);
  const winners = teams.filter((_, i) => scores[i] === maxScore);
  const isTie = winners.length > 1;

  const handlePlayAgain = () => {
    navigation.navigate('TabooSetup');
  };

  return (
    <SafeContainer paddingHorizontal={24}>
      <AppHeader>
        <GoBack />
        <Text
          style={[styles.headerTitle, { color: theme.colors.onBackground }]}
        >
          Game over
        </Text>
        <View style={styles.headerSpacer} />
      </AppHeader>

      <View style={styles.container}>
        <Text
          style={[
            styles.title,
            { color: theme.colors.onBackground },
          ]}
        >
          {isTie ? 'Draw!' : `${winners[0]} wins!`}
        </Text>

        <View style={styles.scoresSection}>
          {teams.map((name, i) => (
            <Text
              key={name}
              style={[
                styles.scoreRow,
                { color: theme.colors.onBackground },
              ]}
            >
              {name}: {scores[i] ?? 0}
            </Text>
          ))}
        </View>

        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: theme.colors.primary },
          ]}
          onPress={handlePlayAgain}
        >
          <Text
            style={[
              styles.buttonText,
              { color: theme.colors.onPrimary },
            ]}
          >
            Play again
          </Text>
        </TouchableOpacity>
      </View>
    </SafeContainer>
  );
};

export default TabooResultsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 32,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  headerSpacer: {
    width: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
    textAlign: 'center',
  },
  scoresSection: {
    marginBottom: 48,
  },
  scoreRow: {
    fontSize: 20,
    fontWeight: '600',
    marginVertical: 8,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    minWidth: 160,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
  },
});
