import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { PhantomProvider } from './components/PhantomProvider';
import { WalletConnection } from './components/WalletConnection';

export default function App() {
  return (
    <PhantomProvider>
      <View style={styles.container}>
        <WalletConnection />
        <StatusBar style="auto" />
      </View>
    </PhantomProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
