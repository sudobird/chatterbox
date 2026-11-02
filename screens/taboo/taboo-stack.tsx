import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TabooProvider } from '../../context/taboo/taboo-context';
import TabooSetupScreen from './setup';
import TabooReadyScreen from './ready';
import TabooPlayScreen from './play';
import TabooResultsScreen from './results';
import { RootStackParamList } from '../../config/navigation-types';
import { SCREENS } from 'config/constants';

const Stack = createNativeStackNavigator<RootStackParamList>();

const TabooStack = () => {
  return (
    <TabooProvider>
      <Stack.Navigator initialRouteName={SCREENS.TABOO_SETUP} id={undefined} screenOptions={{ headerShown: false }}>
        <Stack.Screen name={SCREENS.TABOO_SETUP} component={TabooSetupScreen} />
        <Stack.Screen name={SCREENS.TABOO_READY} component={TabooReadyScreen} />
        <Stack.Screen name={SCREENS.TABOO_PLAY} component={TabooPlayScreen} />
        <Stack.Screen name={SCREENS.TABOO_RESULTS} component={TabooResultsScreen} />
      </Stack.Navigator>
    </TabooProvider>
  );
};

export default TabooStack;
