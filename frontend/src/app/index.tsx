import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { formatiereDauer } from '@/logik/dauer';

export default function StartScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.inhalt} edges={['bottom', 'left', 'right']}>
        <ThemedText type="subtitle">Gemeinsam kochen</ThemedText>
        <ThemedText>
          Die App zerlegt ein Rezept in Aufgaben und verteilt sie auf alle, die mitkochen. Jede
          Person sieht auf dem eigenen Handy, was sie gerade tun soll.
        </ThemedText>
        <ThemedView type="backgroundElement" style={styles.karte}>
          <ThemedText type="smallBold">Beispiel</ThemedText>
          <ThemedText>Pasta kochen ({formatiereDauer(11)})</ThemedText>
        </ThemedView>
        <ThemedText type="small" themeColor="textSecondary">
          Hier entsteht die App. Rezepte und Planung folgen.
        </ThemedText>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  inhalt: {
    flex: 1,
    maxWidth: MaxContentWidth,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  karte: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.one,
  },
});
