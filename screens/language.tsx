import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useGame } from '../context/game';
import { colors } from '../config/colors';
import { Button } from '../components/button';
import { useTypedNavigation } from '../utils/use-navigation';
import { LANGUAGES } from '../config/constants';


const LanguageScreen = () => {
  const { language, setLanguage } = useGame();
  const navigation = useTypedNavigation();

  const handleSelect = (langKey: string) => {
    setLanguage(langKey);
    navigation.goBack();
  };

  const getLabel = (lang: string) => {
    const prefix = lang === language ? '✅' : '';
    return `${prefix}  ${lang}`;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Language 🌐</Text>

      <Button label={getLabel(LANGUAGES.ENGLISH)} onPress={() => handleSelect(LANGUAGES.ENGLISH)} />
      <Button label={getLabel(LANGUAGES.HINDI)} onPress={() => handleSelect(LANGUAGES.HINDI)} />
    </View>
  );
};

export default LanguageScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: colors.background,
    gap: 16
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 40,
  }
});


