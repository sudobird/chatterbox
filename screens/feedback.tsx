import React from 'react';
import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import SafeContainer from 'components/safe-container';
import AppHeader from 'components/app-header';
import GoBack from 'components/go-back';

const GOOGLE_FORM_URL = 'https://forms.gle/Wv9d3YLZS27SMi3T9'; // <-- your form here

const FeedbackScreen = () => {

  return (
    <SafeContainer>
      <AppHeader>
        <GoBack />
      </AppHeader>

      <WebView source={{ uri: GOOGLE_FORM_URL }} style={styles.webview} />
    </SafeContainer>
  );
};

const styles = StyleSheet.create({
  webview: {
    flex: 1,
  },
});

export default FeedbackScreen;
