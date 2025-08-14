import React, { useRef, useEffect } from 'react';
import { StyleSheet, Animated } from 'react-native';
import type { TPrompt } from '../config/types';
import { useTheme, Text } from 'react-native-paper';
import { PROMPT_TYPES } from '../config/constants';

type Props = {
  prompt: TPrompt;
  hotSeatName: string;
}


export const PromptCard = ({ prompt, hotSeatName }: Props) => {
  const theme = useTheme();
  const scale = useRef(new Animated.Value(0.8)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(10)).current;

  // Split text into parts so we can highlight the name
  const parts = prompt?.text?.split(/{name}/gi) ?? [];

  useEffect(() => {
    scale.setValue(0.8);
    opacity.setValue(0);
    translateY.setValue(10);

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
        { opacity, transform: [{ translateY }] },
      ]}
    >
      <Animated.View style={[styles.emojiWrapper, { transform: [{ scale }] }]}>
        <Text style={styles.emoji}>{PROMPT_TYPES[prompt.type].emoji}</Text>
        <Text style={styles.type}>{PROMPT_TYPES[prompt.type].label}</Text>
      </Animated.View>

      <Text style={styles.promptText}>
        {parts.map((part, idx) => (
          <React.Fragment key={idx}>
            {part}
            {idx < parts.length - 1 && (
              <Text style={{ color: theme.colors.primary, fontWeight: '600' }}>
                {hotSeatName || '_____'}
              </Text>
            )}
          </React.Fragment>
        ))}
      </Text>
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