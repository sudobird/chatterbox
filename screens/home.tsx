import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
} from 'react-native';
import { useGame } from '../context/game';
import { Button } from '../components/button';
import { SCREENS } from '../config/constants';
import { colors } from '../config/colors';
import { useTypedNavigation } from '../utils/use-navigation';



const Sign = ({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) => {
  return (
    <Button label={label} onPress={onPress} />
  );
};



const HomeScreen = () => {
  const navigation = useTypedNavigation();
  const { language } = useGame();

  return (
    <ImageBackground
      style={styles.bg}
      resizeMode="repeat"
    >

      <View style={styles.titleContainer}>
        <Text style={styles.title}>
          Hot Seat
        </Text>
        <Text style={styles.title}>
          🔥
        </Text>
      </View>


      <View style={styles.signpostWrapper}>

        <View style={styles.pole} />

        <View style={styles.signs}>
          <Sign label="😈 Let's Play" onPress={() => navigation.navigate(SCREENS.PROMPT)} />
          <Sign
            label={`🌐 Language: ${language}`}
            onPress={() => navigation.navigate(SCREENS.LANGUAGE)}
          />
          {/* <Sign
            label={`🎭 Moods`}
            onPress={() => navigation.navigate(SCREENS.MOODS)}
          /> */}
          <Sign label="💌 Feedback" onPress={() => navigation.navigate(SCREENS.FEEDBACK)} />
          {/* <Sign label="☕ Buy us a coffee" onPress={() => console.log('Support')} /> */}
        </View>
      </View>
    </ImageBackground>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleContainer: {
    marginBottom: 50,
    alignItems: 'center'
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
  },
  signpostWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  pole: {
    position: 'absolute',
    top: -20,
    width: 6,
    height: '140%',
    backgroundColor: colors.pole,
    borderRadius: 4,
    zIndex: 1,
    opacity: 0.5
  },
  signs: {
    alignItems: 'center',
    gap: 16,
    zIndex: 2
  }
});