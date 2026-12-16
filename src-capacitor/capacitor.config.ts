import { defineCapacitorConfig } from '@quasar/app-vite/capacitor';
import appConfig from './../package.json' with { type: 'json' };

export default defineCapacitorConfig({
  appId: appConfig.appId,
  appName: appConfig.productName,
  webDir: 'www',
  server: {
    androidScheme: 'https',
    url: 'http://192.168.4.36:9500'
  },
  plugins: {
    CapacitorSQLite: {
      iosDatabaseLocation: 'Library/CapacitorDatabase',
      iosIsEncryption: true,
      iosKeychainPrefix: 'symbiota.mobile.checklist',
      iosBiometric: {
        biometricAuth: false,
        biometricTitle: 'Biometric login for capacitor sqlite'
      },
      androidIsEncryption: true,
      androidBiometric: {
        biometricAuth: false,
        biometricTitle: 'Biometric login for capacitor sqlite',
        biometricSubTitle: 'Log in using your biometric'
      },
      electronIsEncryption: true,
      electronWindowsLocation: 'C:\\ProgramData\\CapacitorDatabases',
      electronMacLocation: '/Volumes/Development_Lacie/Development/Databases',
      electronLinuxLocation: 'Databases'
    }
  }
});
