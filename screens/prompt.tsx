import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity
} from 'react-native';
import { useGame } from '../context/game';
import { HotSeatSelec } from '../components/hot-seat-select';
import { PromptCard } from '../components/prompt-card';
import { TPrompt } from '../config/types';
import { getPrompts } from '../utils/get-prompts';
import { colors } from '../config/colors';
import { Button } from '../components/button';
import { useTypedNavigation } from '../utils/use-navigation';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';



const PromptScreen = () => {
  const navigation = useTypedNavigation();
  const { hotSeatName, moods, language } = useGame();
  const [currentPrompt, setCurrentPrompt] = useState<TPrompt | null>(null);
  const [showHotSeatSelector, setShowHotSeatSelector] = useState(false);

  const insets = useSafeAreaInsets();
  const allPrompts = getPrompts(language, moods);

  const getRandomPrompt = () => {
    const index = Math.floor(Math.random() * allPrompts.length);
    setCurrentPrompt(allPrompts[index]);
  };

  const nextPrompt = () => {
    getRandomPrompt();
  }

  useEffect(() => {
    getRandomPrompt();
  }, []);

  useEffect(() => {
    if (!hotSeatName.trim()) {
      setShowHotSeatSelector(true);
    } else {
      setShowHotSeatSelector(false);
    }
  }, [hotSeatName]);

  return (
    <SafeAreaView style={styles.safeArea}>

      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.topBarText}>←</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setShowHotSeatSelector(true)}>
          <Text style={styles.topBarText}>🎯 {hotSeatName}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {currentPrompt ? (
          <PromptCard prompt={currentPrompt} hotSeatName={hotSeatName} />
        ) : (
          <Text style={styles.empty}>oopsy! No prompts! Close the app and talk! 💁</Text>
        )}
      </View>

      {
        currentPrompt &&
        <View style={[styles.bottomButton, { paddingBottom: insets.bottom || 20 }]}>
          <Button label="Next" onPress={nextPrompt} />
        </View>
      }

      {showHotSeatSelector && <HotSeatSelec onClose={() => setShowHotSeatSelector(false)} />}
    </SafeAreaView>
  );
};

export default PromptScreen;
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
  },
  topBar: {
    height: 56,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  topBarText: {
    fontSize: 20,
    color: colors.text,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    justifyContent: 'center'
  },
  empty: {
    paddingInline: 40,
    fontSize: 18,
    textAlign: 'center'
  },
  bottomButton: {
    paddingHorizontal: 40,
  },
});
