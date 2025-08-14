import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Text, useTheme } from 'react-native-paper';
import SafeContainer from 'components/safe-container';
import AppHeader from 'components/app-header';
import GoBack from 'components/go-back';
import * as Haptics from 'expo-haptics';
import { getDilemmas } from 'utils/get-dilemmas';
import { TDilemma } from 'config/types';

const DILEMMAS = getDilemmas();

const getRandomDilemma = () => {
  const index = Math.floor(Math.random() * DILEMMAS.length);
  return DILEMMAS[index];
};

export default function DecisionDilemmaScreen() {
  const theme = useTheme();
  const [dilemma, setDilemma] = useState<TDilemma>(getRandomDilemma());

  const handleNext = () => {
    Haptics.selectionAsync();
    setDilemma(getRandomDilemma());
  };

  const [partA, partB] = dilemma.conflict.replace(/\?/g, "").split("OR");

  return (
    <SafeContainer>
      <AppHeader>
        <GoBack />
        <Text variant="titleLarge">Decision Dilemma</Text>
        <View />
      </AppHeader>

      {/* Content */}
      <View style={styles.content}>
        <Text variant='titleLarge'>🤔</Text>
        <Text variant='titleMedium'>{dilemma.essence}</Text>
        <Text style={styles.dilemmaText}>{partA.trim()}</Text>
        <Text style={[styles.dilemmaText, styles.OR, { backgroundColor: theme.colors.secondary }]}>OR</Text>
        <Text style={styles.dilemmaText}>{partB.trim()}</Text>
      </View>

      {/* Next Button */}
      <Button
        mode="contained"
        onPress={handleNext}
        style={{ borderRadius: 12, width: '80%', alignSelf: 'center' }}
        contentStyle={{ paddingVertical: 8 }}
        labelStyle={{ fontSize: 18 }}
      >
        Next
      </Button>
    </SafeContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    textAlign: 'center',
    gap: 10
  },
  dilemmaText: {
    fontSize: 20,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 28,
  },
  OR: { fontSize: 14, paddingVertical: 4, paddingHorizontal: 16, borderRadius: 8 }
});
