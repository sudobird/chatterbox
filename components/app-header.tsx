import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from 'react-native-paper';

export const HEADER_HEIGHT = 56;

type AppHeaderProps = {
  children: React.ReactNode;           // put back button, title, actions here
  style?: StyleProp<ViewStyle>;
  showDivider?: boolean;               // default true
  height?: number;                     // default HEADER_HEIGHT
  paddingHorizontal?: number;          // default 16
};

export default function AppHeader({
  children,
  style,
  showDivider = true,
  height = HEADER_HEIGHT,
  paddingHorizontal = 0,
}: AppHeaderProps) {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.row,
        {
          height,
          paddingHorizontal,
          backgroundColor: theme.colors.background,
          borderBottomWidth: showDivider ? StyleSheet.hairlineWidth : 0,
          borderBottomColor: theme.colors.outlineVariant
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
