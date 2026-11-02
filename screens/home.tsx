import React from 'react';
import {
  View,
  StyleSheet,
  Image
} from 'react-native';
import { useGame } from '../context/game';
import { Button, useTheme, Text } from 'react-native-paper';
import { SCREENS } from '../config/constants';
import { useTypedNavigation } from '../utils/use-navigation';
import Logo from '../assets/logo.png';
import SafeContainer from 'components/safe-container';
import HomeFooter from 'components/home-footer';


const HomeScreen = () => {
  const navigation = useTypedNavigation();
  const theme = useTheme();
  const { mode } = useGame();

  const startGame = () => {
    if (mode === 'ROAST') {
      navigation.navigate(SCREENS.ROAST);
    } else {
      navigation.navigate(SCREENS.DILEMMA)
    }
  }

  return (
    <SafeContainer style={styles.bg}>

      <Image source={Logo} style={styles.logo} />


      <View style={styles.signpostWrapper}>

        <View style={styles.signs}>
          <Button
            mode="contained"
            onPress={startGame}
            style={{
              backgroundColor: theme.colors.secondary,
              borderRadius: 50,
              paddingVertical: 8,
              minWidth: 200,
            }}
          >
            <Text variant="titleLarge">Start Game</Text>
          </Button>
          <Button
            mode="contained"
            onPress={() => navigation.navigate(SCREENS.TABOO_SETUP)}
            style={{
              backgroundColor: theme.colors.secondary,
              borderRadius: 50,
              paddingVertical: 8,
              minWidth: 200,
            }}
          >
            <Text variant="titleLarge">Taboo</Text>
          </Button>
          <Button
            mode="outlined"
            onPress={() => navigation.navigate(SCREENS.MODE)}
            style={{
              minWidth: 200,
              borderRadius: 50,
              borderWidth: 2,
              borderColor: theme.colors.primary, // default to brand red
            }}
            labelStyle={{ fontSize: 16, fontWeight: '700' }}
            textColor={theme.colors.onSurface}
          >
            Mode: {mode === 'ROAST' ? 'Roast Roulette' : 'Decision Dilemma'}
          </Button>

          {
            mode === 'ROAST' &&
            <Button
              mode="outlined"
              onPress={() => navigation.navigate(SCREENS.PLAYERS)}
              style={{
                minWidth: 200,
                borderRadius: 50,
                borderWidth: 2,
                borderColor: theme.colors.tertiary, // default to brand red
              }}
              labelStyle={{ fontSize: 16, fontWeight: '700' }}
              textColor={theme.colors.onSurface}
            >
              Players
            </Button>
          }

          <Button
            onPress={() => navigation.navigate(SCREENS.FEEDBACK)}
            labelStyle={{ fontSize: 16, fontWeight: '700' }}
            textColor={theme.colors.onSurface}
          >
            Feedback
          </Button>
          {/* <Sign label="☕ Buy us a coffee" onPress={() => console.log('Support')} /> */}
        </View>
      </View>

      <HomeFooter />

    </SafeContainer>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    marginTop: 40,
    width: '70%',
    maxHeight: 70,
    resizeMode: 'contain',
    // borderWidth: 1
  },
  signpostWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    flex: 1,
    // borderWidth: 1
  },
  signs: {
    alignItems: 'center',
    gap: 16,
  }
});