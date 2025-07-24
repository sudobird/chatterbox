// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/home';
import PromptScreen from './screens/prompt';
import LanguageScreen from './screens/language';
import MoodsScreen from './screens/moods';
import FeedbackScreen from './screens/feedback';
import { GameProvider } from './context/game';
import { RootStackParamList } from './config/navigation-types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <GameProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Prompt" component={PromptScreen} />
          <Stack.Screen name="Language" component={LanguageScreen} />
          <Stack.Screen name="Moods" component={MoodsScreen} />
          <Stack.Screen name="Feedback" component={FeedbackScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </GameProvider>
  );
}
