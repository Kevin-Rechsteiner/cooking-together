import type { ConfigContext, ExpoConfig } from 'expo/config';

// Die Webseite läuft auf dem Klassenserver unter einem Unterpfad,
// z. B. /projects/cooking-together/develop. Jenkins setzt ihn beim Build
// über EXPO_BASE_URL. Lokal bleibt er leer.
export default ({ config }: ConfigContext): ExpoConfig => ({
  ...(config as ExpoConfig),
  experiments: {
    ...config.experiments,
    baseUrl: process.env.EXPO_BASE_URL ?? '',
  },
});
