import React, { createContext, useContext, useEffect, useState } from 'react';
import { useWeb3React } from '@web3-react/core';
import { ethers } from 'ethers';
import { CONTRACT_ADDRESSES, CONTRACT_ABIS } from '../contracts/config';

export const Web3Context = createContext();

export const Web3ContextProvider = ({ children }) => {
  const { library, account, active, activate, deactivate, chainId } = useWeb3React();
  const [contracts, setContracts] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize contracts when provider is available
  useEffect(() => {
    const initContracts = async () => {
      if (!library || !active) {
        setContracts({});
        setIsLoading(false);
        return;
      }

      try {
        const signer = library.getSigner();
        const networkId = await signer.getChainId();
        
        // Get contract addresses for the current network
        const networkAddresses = CONTRACT_ADDRESSES[networkId];
        if (!networkAddresses) {
          throw new Error('Unsupported network');
        }

        // Initialize contract instances
        const tokenInstance = new ethers.Contract(
          networkAddresses.token,
          CONTRACT_ABIS.token,
          signer
        );

        const stakingInstance = new ethers.Contract(
          networkAddresses.staking,
          CONTRACT_ABIS.staking,
          signer
        );

        const escrowInstance = new ethers.Contract(
          networkAddresses.escrow,
          CONTRACT_ABIS.escrow,
          signer
        );

        const reputationInstance = new ethers.Contract(
          networkAddresses.reputation,
          CONTRACT_ABIS.reputation,
          signer
        );

        const daoInstance = new ethers.Contract(
          networkAddresses.dao,
          CONTRACT_ABIS.dao,
          signer
        );

        setContracts({
          token: tokenInstance,
          staking: stakingInstance,
          escrow: escrowInstance,
          reputation: reputationInstance,
          dao: daoInstance,
        });
        setError(null);
      } catch (err) {
        console.error('Error initializing contracts:', err);
        setError('Failed to initialize contracts. Please check your network connection.');
        setContracts({});
      } finally {
        setIsLoading(false);
      }
    };

    initContracts();
  }, [library, active, chainId]);

  // Connect wallet function
  const connectWallet = async (connector) => {
    try {
      setIsLoading(true);
      await activate(connector);
    } catch (error) {
      console.error('Error connecting wallet:', error);
      setError('Failed to connect wallet');
    } finally {
      setIsLoading(false);
    }
  };

  // Disconnect wallet function
  const disconnectWallet = () => {
    try {
      deactivate();
      setContracts({});
    } catch (error) {
      console.error('Error disconnecting wallet:', error);
      setError('Failed to disconnect wallet');
    }
  };

  return (
    <Web3Context.Provider
      value={{
        account,
        active,
        contracts,
        isLoading,
        error,
        connectWallet,
        disconnectWallet,
      }}
    >
      {children}
    </Web3Context.Provider>
  );
};

export const useWeb3 = () => {
  const context = useContext(Web3Context);
  if (!context) {
    throw new Error('useWeb3 must be used within a Web3Provider');
  }
  return context;
};
