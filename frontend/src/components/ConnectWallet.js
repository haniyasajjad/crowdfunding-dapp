import { useState } from 'react';
import { ethers } from 'ethers';
import KYCRegistryABI from '../abi/KYCRegistry_Haniya.json';
import CrowdfundingABI from '../abi/Crowdfunding_Haniya.json';

function ConnectWallet({ setAccount, setBalance, setProvider, setKycContract, setCrowdfundingContract }) {
  const [error, setError] = useState('');

  const connect = async () => {
    if (window.ethereum) {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const network = await provider.getNetwork();
        console.log("Provider network:", network); // Debug network
        console.log("Network chainId:", network.chainId.toString());
        
        // Check if we're on the correct network (localhost)
        if (network.chainId !== 31337n) {
          try {
            // Try to switch to localhost network
            await window.ethereum.request({
              method: 'wallet_switchEthereumChain',
              params: [{ chainId: '0x7A69' }], // 31337 in hex
            });
            // Wait a bit for the network to switch
            await new Promise(resolve => setTimeout(resolve, 1000));
            // Get the network again after switching
            const newNetwork = await provider.getNetwork();
            if (newNetwork.chainId !== 31337n) {
              setError('Please manually switch to localhost network (Chain ID: 31337) in MetaMask');
              return;
            }
          } catch (switchError) {
            // If switching fails, try to add the network
            try {
              await window.ethereum.request({
                method: 'wallet_addEthereumChain',
                params: [{
                  chainId: '0x7A69',
                  chainName: 'Hardhat Local',
                  rpcUrls: ['http://127.0.0.1:8545'],
                  nativeCurrency: {
                    name: 'ETH',
                    symbol: 'ETH',
                    decimals: 18
                  }
                }]
              });
              // Wait a bit for the network to be added and switched
              await new Promise(resolve => setTimeout(resolve, 1000));
            } catch (addError) {
              setError('Please manually switch to localhost network (Chain ID: 31337) in MetaMask');
              return;
            }
          }
        }
        
        await provider.send('eth_requestAccounts', []);
        const signer = await provider.getSigner();
        const account = await signer.getAddress();
        const balance = await provider.getBalance(account);
        console.log("Raw balance:", balance.toString()); // Debug balance
        const kycContract = new ethers.Contract(
          '0x5fbdb2315678afecb367f032d93f642f64180aa3', // KYCRegistry_Haniya address
          KYCRegistryABI.abi,
          signer
        );
        const crowdfundingContract = new ethers.Contract(
          '0xe7f1725e7734ce288f8367e1bb143e90bb3f0512', // Crowdfunding_Haniya address
          CrowdfundingABI.abi,
          signer
        );
        
        // Check if contract exists at the address
        const contractCode = await provider.getCode('0xe7f1725e7734ce288f8367e1bb143e90bb3f0512');
        console.log("Contract code length:", contractCode.length);
        console.log("Contract exists:", contractCode !== "0x");
        
        if (contractCode === "0x") {
          setError('Contract not found at address. Please redeploy contracts.');
          return;
        }
        
        // Test the contract connection
        try {
          const count = await crowdfundingContract.getCampaignCount();
          console.log("Contract test successful, campaign count:", count.toString());
        } catch (testError) {
          console.error("Contract test failed:", testError);
          setError('Contract connection failed: ' + testError.message);
          return;
        }
        setAccount(account);
        setBalance(ethers.formatEther(balance));
        setProvider(provider);
        setKycContract(kycContract);
        setCrowdfundingContract(crowdfundingContract);
        setError('');
      } catch (err) {
        setError('Failed to connect to MetaMask: ' + err.message);
      }
    } else {
      setError('Please install MetaMask');
    }
  };

  return (
    <div className="p-4">
      <button
        onClick={connect}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Connect MetaMask
      </button>
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
}

export default ConnectWallet;


  