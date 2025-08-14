import React from 'react';
import { StyleProp, TouchableOpacity, ViewStyle } from 'react-native';
import { Icon, useTheme, MD3Theme } from 'react-native-paper';

type TouchIconProps = {
  onPress: () => void;
  hitSlop?: number;
  style?: StyleProp<ViewStyle>;
  size?: number;
  iconSource: string;
  iconColor?: string;
}

export default function TouchIcon({
  onPress,
  hitSlop = 8,
  style,
  size = 24,
  iconSource,
  iconColor
}: TouchIconProps) {
  const theme = useTheme<MD3Theme>();

  return (
    <TouchableOpacity
      onPress={onPress}
      hitSlop={hitSlop}
      style={[style]}
    >
      <Icon source={iconSource} size={size} color={iconColor || theme.colors.onSurface} />
    </TouchableOpacity >
  );
}