import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme, Button, Chip, Text, type MD3Theme } from 'react-native-paper';
import SafeContainer from '../components/safe-container';
import AppHeader from '../components/app-header';
import GoBack from 'components/go-back';
import { useTypedNavigation } from '../utils/use-navigation';
import { useGame } from '../context/game';
import { LANGUAGES, PROMPT_TYPES } from '../config/constants';
import { TPromptType, TLanguage } from '../config/types';

export default function RoastRouletteSettings() {
  const theme = useTheme();
  const nav = useTypedNavigation();
  const { language, setLanguage, promptTypes, setPromptTypes } = useGame();

  const [selectedLanguage, setSelectedLanguage] = React.useState<TLanguage>(language);
  const [selectedTypes, setSelectedTypes] = React.useState<TPromptType[]>(promptTypes as TPromptType[]);

  const toggleType = (type: TPromptType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const saveAndClose = () => {
    setLanguage(selectedLanguage);
    setPromptTypes(selectedTypes);
    nav.goBack();
  };

  const chipMode = (selected: boolean) => (
    selected ? 'flat' : 'outlined'
  );

  const chipStyles = (selected: boolean, theme: MD3Theme) => ({
    backgroundColor: selected
      ? theme.colors.secondary
      : theme.colors.background,
  });

  const chipTextStyles = (selected: boolean, theme: MD3Theme) => ({
    color: selected
      ? theme.colors.onSecondary
      : theme.colors.onSurface,
  });

  return (
    <SafeContainer>
      <AppHeader>
        <GoBack />
        <Text variant="titleLarge">Settings</Text>
        <View style={{ width: 48 }} />
      </AppHeader>

      <View style={styles.section}>
        <Text variant="titleMedium" style={styles.sectionTitle}>Select Language</Text>
        <View style={styles.row}>
          {Object.values(LANGUAGES).map((lang) => {
            const selected = selectedLanguage === lang;
            return (
              <Chip
                key={lang}
                selected={selected}
                mode={chipMode(selected)}
                showSelectedCheck={false}
                onPress={() => setSelectedLanguage(lang)}
                selectedColor={undefined} // disable default purple color
                style={[styles.chip, chipStyles(selected, theme)]}
                textStyle={chipTextStyles(selected, theme)}
              >
                {lang}
              </Chip>
            );
          })}
        </View>
      </View>

      <View style={styles.section}>
        <Text variant="titleMedium" style={styles.sectionTitle}>Toggle Prompt Types</Text>
        <View style={styles.row}>
          {(Object.keys(PROMPT_TYPES) as TPromptType[]).map((type) => {
            const selected = selectedTypes.includes(type);
            return (
              <Chip
                key={type}
                selected={selected}
                mode={chipMode(selected)}
                showSelectedCheck={false}
                onPress={() => toggleType(type)}
                selectedColor={undefined}
                style={[styles.chip, chipStyles(selected, theme)]}
                textStyle={chipTextStyles(selected, theme)}
              >
                {PROMPT_TYPES[type].label}
              </Chip>
            );
          })}
        </View>
      </View>

      <View style={styles.section}>
        <Text variant="titleMedium" style={styles.sectionTitle}>Moods</Text>
        <Text style={{ color: theme.colors.onSurfaceVariant }}>Coming soon…</Text>
      </View>

      <View style={{ flex: 1 }} />

      <View style={{ marginVertical: 16, }}>
        <Button
          mode="contained"
          onPress={saveAndClose}
          style={{ borderRadius: 12, width: '80%', alignSelf: 'center' }}
          contentStyle={{ paddingVertical: 8 }}
          labelStyle={{ fontSize: 18 }}
        >
          Save
        </Button>
      </View>
    </SafeContainer>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    marginBottom: 8,
  },
});
