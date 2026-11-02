// App.tsx
import React from 'react';
import { useFonts } from 'expo-font';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import 'react-native-reanimated'

import HomeScreen from './screens/home';
import RoastRouletteScreen from './screens/roast-roulette';
import RoastRouletteSettings from 'screens/roast-roulette-settings';
import FeedbackScreen from './screens/feedback';
import ModesScreen from 'screens/mode';
import PlayersScreen from 'screens/players';
import DecisionDilemmaScreen from 'screens/decision-dilemma';
import { GameProvider } from './context/game';
import { RootStackParamList } from './config/navigation-types';
import FancyFont from './assets/WinkySans-VariableFont_wght.ttf';
import { PaperProvider } from 'react-native-paper';
import { ChatterBoxTheme } from './config/theme';
import TabooStack from 'screens/taboo/taboo-stack';


const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [fontsLoaded] = useFonts({
    FancyFont,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <PaperProvider theme={ChatterBoxTheme}>
      <GameProvider>
        <NavigationContainer>
          <Stack.Navigator id={undefined} screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Mode" component={ModesScreen} />
            <Stack.Screen name="Players" component={PlayersScreen} />
            <Stack.Screen name="Roast" component={RoastRouletteScreen} />
            <Stack.Screen name="RoastRouletteSettings" component={RoastRouletteSettings} />
            <Stack.Screen name="Dilemma" component={DecisionDilemmaScreen} />
            <Stack.Screen name="Feedback" component={FeedbackScreen} />
            <Stack.Screen name="TabooSetup" component={TabooStack} />
          </Stack.Navigator>
        </NavigationContainer>
      </GameProvider>
    </PaperProvider>
  );
}
