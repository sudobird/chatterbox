import React, { useRef, useEffect } from 'react';
import { Text, StyleSheet, Animated } from 'react-native';
import type { TPrompt } from '../config/types';
import { PROMPT_TYPES } from '../config/constants';

type Props = {
  prompt: TPrompt;
  hotSeatName: string;
}


export const PromptCard = ({ prompt, hotSeatName }: Props) => {
  const scale = useRef(new Animated.Value(0.8)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(10)).current;

  const interpolatedText = prompt?.text?.replace(
    /{name}/gi,
    hotSeatName || '_____'
  );

  useEffect(() => {
    // Reset values
    scale.setValue(0.8);
    opacity.setValue(0);
    translateY.setValue(10);

    // Animate all together
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
        friction: 4,
        tension: 80,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [prompt]);

  return (
    <Animated.View
      style={[
        styles.card,
        {
          opacity,
          transform: [{ translateY }],
        },
      ]}
    >
      <Animated.View style={[styles.emojiWrapper, { transform: [{ scale }] }]}>
        <Text style={styles.emoji}>{prompt.emoji}</Text>
        <Text style={styles.type}>{PROMPT_TYPES[prompt.type].label}</Text>
      </Animated.View>

      <Text style={styles.promptText}>{interpolatedText}</Text>
    </Animated.View>
  );
};


const styles = StyleSheet.create({
  card: {
  },
  promptText: {
    fontSize: 20,
    fontWeight: '500',
    textAlign: 'center',
  },
  emojiWrapper: {
    alignItems: 'center',
    marginBottom: 24,
  },
  emoji: {
    fontSize: 32,
  },
  type: {
    fontSize: 16
  }
});