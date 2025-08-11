import React from 'react';
import { PhantomProvider as PhantomSDKProvider } from '@phantom/react-native-sdk';
import { AddressType } from '@phantom/react-native-sdk';

interface PhantomProviderProps {
  children: React.ReactNode;
}

export const PhantomProvider: React.FC<PhantomProviderProps> = ({ children }) => {
  const config = {
    organizationId: "phantom-wallet-demo", // Replace with your organization ID
    scheme: "mywalletapp",
    embeddedWalletType: "user-wallet" as const,
    addressTypes: [AddressType.solana],
    apiBaseUrl: "https://api.phantom.app/v1/wallets",
    authOptions: {
      redirectUrl: "mywalletapp://phantom-auth-callback"
    }
  };

  return (
    <PhantomSDKProvider config={config}>
      {children}
    </PhantomSDKProvider>
  );
};