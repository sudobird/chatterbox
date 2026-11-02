import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from 'react-native-paper';
import { useTaboo } from '../../context/taboo/taboo-context';
import { useTypedNavigation } from '../../utils/use-navigation';

const TabooReadyScreen = () => {
  const theme = useTheme();
  const navigation = useTypedNavigation();
  const { teams, currentTeamIndex } = useTaboo();

  const teamName = teams[currentTeamIndex] ?? 'Your team';

  const handleStart = () => {
    navigation.replace('TabooPlay');
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}
    >
      <Text
        style={[
          styles.title,
          { color: theme.colors.onBackground },
        ]}
      >
        {teamName}
      </Text>
      <Text
        style={[
          styles.subtitle,
          { color: theme.colors.onSurfaceVariant },
        ]}
      >
        {"You're up! Get ready to describe the word."}
      </Text>

      <TouchableOpacity
        style={[
          styles.startButton,
          { backgroundColor: theme.colors.primary },
        ]}
        onPress={handleStart}
      >
        <Text
          style={[
            styles.startText,
            { color: theme.colors.onPrimary },
          ]}
        >
          Start
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default TabooReadyScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 48,
  },
  startButton: {
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 12,
    minWidth: 160,
    alignItems: 'center',
  },
  startText: {
    fontSize: 20,
    fontWeight: '600',
  },
});
