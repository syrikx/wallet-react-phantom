import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useConnect, useAccounts, useDisconnect } from '@phantom/react-native-sdk';

export const WalletConnection: React.FC = () => {
  const { connect, isConnecting } = useConnect();
  const { accounts } = useAccounts();
  const { disconnect } = useDisconnect();

  const handleConnect = async () => {
    try {
      await connect();
      Alert.alert('Success', 'Wallet connected successfully!');
    } catch (error) {
      console.error('Connection failed:', error);
      Alert.alert('Error', 'Failed to connect wallet');
    }
  };

  const handleDisconnect = async () => {
    try {
      await disconnect();
      Alert.alert('Success', 'Wallet disconnected!');
    } catch (error) {
      console.error('Disconnect failed:', error);
      Alert.alert('Error', 'Failed to disconnect wallet');
    }
  };

  const isConnected = accounts && accounts.length > 0;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Phantom Wallet Demo</Text>
      
      {!isConnected ? (
        <View style={styles.section}>
          <Text style={styles.description}>
            Connect your Phantom wallet to get started
          </Text>
          <TouchableOpacity
            style={styles.connectButton}
            onPress={handleConnect}
            disabled={isConnecting}
          >
            <Text style={styles.buttonText}>
              {isConnecting ? 'Connecting...' : 'Connect Wallet'}
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.section}>
          <Text style={styles.description}>✅ Wallet Connected!</Text>
          
          {accounts.map((account, index) => (
            <View key={index} style={styles.accountInfo}>
              <Text style={styles.accountLabel}>Address:</Text>
              <Text style={styles.accountAddress} numberOfLines={1}>
                {account.address}
              </Text>
              <Text style={styles.accountLabel}>Type:</Text>
              <Text style={styles.accountType}>{account.addressType}</Text>
            </View>
          ))}
          
          <TouchableOpacity
            style={styles.disconnectButton}
            onPress={handleDisconnect}
          >
            <Text style={styles.buttonText}>Disconnect</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  section: {
    width: '100%',
    alignItems: 'center',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
  },
  connectButton: {
    backgroundColor: '#AB47BC',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  disconnectButton: {
    backgroundColor: '#f44336',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  accountInfo: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    width: '100%',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  accountLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 10,
  },
  accountAddress: {
    fontSize: 12,
    color: '#666',
    fontFamily: 'monospace',
    marginTop: 5,
  },
  accountType: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
    textTransform: 'uppercase',
  },
});