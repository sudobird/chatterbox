import React from 'react';
import { SafeAreaView, ScrollView, View, Text, Switch, StyleSheet, TouchableOpacity } from 'react-native';
import { useGame } from '../context/game';
import { MOODS } from '../config/constants';
import { TMoodKeys } from '../config/types';
import { colors } from '../config/colors';
import { useTypedNavigation } from '../utils/use-navigation';

const MoodsScreen = () => {
  const navigation = useTypedNavigation();
  const { moods, setMoods } = useGame();

  const toggleMood = (mood: TMoodKeys) => {
    if (moods.includes(mood)) {
      setMoods(moods.filter((m) => m !== mood));
    } else {
      setMoods([...moods, mood]);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.title}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Moods 🎭</Text>
          <View></View>
        </View>


        {Object.entries(MOODS).map(([key, value]) => {
          const moodKey = key as TMoodKeys;
          return (
            <View key={key} style={styles.moodRow}>
              <View style={styles.moodLabelsContainer}>
                <Text style={styles.moodLabel}>{value.label}</Text>
                <Text style={styles.moodDescription}>{value.description}</Text>
              </View>
              <Switch
                style={styles.switch}
                value={moods.includes(moodKey)}
                onValueChange={() => toggleMood(moodKey)}
              />
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};

export default MoodsScreen;


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  container: {
    flex: 1,
    padding: 30,
  },
  moodRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    justifyContent: 'space-between',
    gap: 10
  },
  moodLabelsContainer: {
    flex: 1,
  },
  moodLabel: {
    fontSize: 18,
    fontWeight: '500',
  },
  switch: {
    transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }]
  },
  moodDescription: {
    fontSize: 14,
    color: colors.textLight,
  },
});
