import { MD3LightTheme as DefaultTheme, MD3Theme, configureFonts } from 'react-native-paper'

const baseFonts = DefaultTheme.fonts;

// Clone every MD3 font slot and override fontFamily
const customFonts = Object.fromEntries(
  Object.entries(baseFonts).map(([k, v]) => [k, { ...v, fontFamily: 'FancyFont' }])
) as typeof baseFonts;

export const ChatterBoxTheme: MD3Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,

    // 🎨 Primary brand colors
    primary: '#FF6B6B',     // Watermelon red
    secondary: '#FFD93D',   // Sunny yellow

    // 🪄 Background and surface
    background: '#FFF5E1',  // Cream background
    surface: '#FFFFFF',

    // 🖋 Text colors
    onPrimary: '#FFFFFF',
    onSecondary: '#000000',
    onBackground: '#222831',
    onSurface: '#222831',

    // 🩵 Accent (optional)
    tertiary: '#6BCB77',     // Mint green
  },
  fonts: configureFonts({
    config: customFonts
  })
}
