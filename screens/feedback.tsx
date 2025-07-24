import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { WebView } from 'react-native-webview';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../config/colors';
import { useTypedNavigation } from '../utils/use-navigation';

const GOOGLE_FORM_URL = 'https://forms.gle/Wv9d3YLZS27SMi3T9'; // <-- your form here

const FeedbackScreen = () => {
  const navigation = useTypedNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.topBarText}>←</Text>
        </TouchableOpacity>
      </View>

      <WebView source={{ uri: GOOGLE_FORM_URL }} style={styles.webview} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  topBar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20
  },
  topBarText: {
    fontSize: 20,
    color: colors.text,
    fontWeight: '600',
  },
  container: {
    flex: 1,
    backgroundColor: colors.feedbackScreenBg,
  },
  webview: {
    flex: 1,
  },
});

export default FeedbackScreen;
