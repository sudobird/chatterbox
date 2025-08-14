import React from 'react';
import { ViewStyle, StyleProp } from 'react-native';
import { SafeAreaView, Edge } from 'react-native-safe-area-context';
import { useTheme } from 'react-native-paper';

type SafeContainerProps = {
  children: React.ReactNode;
  edges?: Edge[];
  style?: StyleProp<ViewStyle>;
  paddingHorizontal?: number; // default 16
};

export default function SafeContainer({
  children,
  edges = ['top', 'left', 'right', 'bottom'],
  style,
  paddingHorizontal = 16,
}: SafeContainerProps) {
  const theme = useTheme();
  return (
    <SafeAreaView
      edges={edges}
      style={[
        {
          flex: 1,
          backgroundColor: theme.colors.background,
          paddingHorizontal,
        },
        style,
      ]}
    >
      {children}
    </SafeAreaView>
  );
}
