import React from 'react';
import { Pressable, StyleSheet, Text, ViewStyle, TextStyle } from 'react-native';
import { colors } from '../config/colors';
import * as Haptics from 'expo-haptics';

interface Props {
  label: string;
  onPress: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
  haptic?: boolean; // optional prop to disable haptics if needed
}

export const Button = ({ label, onPress, style, textStyle, haptic = true }: Props) => {

  const handlePress = () => {
    if (haptic) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.buttonText, textStyle]}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.buttonBg,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 6,
    shadowColor: colors.shadow,
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressed: {
    backgroundColor: colors.buttonPressed,
  },
  buttonText: {
    fontSize: 18,
    color: colors.buttonText,
    // fontFamily: 'FancyFont',
  },
});
