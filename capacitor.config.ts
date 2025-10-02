import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.80e956988aff49518b6f6441fd8dc793',
  appName: 'docubot-navigator',
  webDir: 'dist',
  server: {
    url: "https://robotkhkttanquoi.com",
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: "#3b82f6",
      showSpinner: false,
      androidSpinnerStyle: "large",
      iosSpinnerStyle: "small",
      spinnerColor: "#ffffff"
    },
    StatusBar: {
      backgroundColor: "#3b82f6",
      style: "light"
    }
  }
};

export default config;