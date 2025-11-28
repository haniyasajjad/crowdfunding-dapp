import { useState } from 'react';
import ConnectWallet from './components/ConnectWallet';
import KYCForm from './components/KYCForm';
import CampaignForm from './components/CampaignForm';
import CampaignList from './components/CampaignList';
import './index.css';

function App() {
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState(null);
  const [provider, setProvider] = useState(null);
  const [kycContract, setKycContract] = useState(null);
  const [crowdfundingContract, setCrowdfundingContract] = useState(null);
  const [message, setMessage] = useState('');

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Crowdfunding DApp</h1>
      <p className="mb-4">Developed by Haniya Sajjad, Roll No. 22i1081</p>
      {account ? (
        <div>
          <p>Wallet: {account}</p>
          <p>Balance: {balance} ETH</p>
        </div>
      ) : (
        <ConnectWallet
          setAccount={setAccount}
          setBalance={setBalance}
          setProvider={setProvider}
          setKycContract={setKycContract}
          setCrowdfundingContract={setCrowdfundingContract}
        />
      )}
      {message && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4">
          {message}
        </div>
      )}
      {account && (
        <>
          <KYCForm account={account} kycContract={kycContract} setMessage={setMessage} />
          <CampaignForm account={account} crowdfundingContract={crowdfundingContract} setMessage={setMessage} />
          <CampaignList account={account} crowdfundingContract={crowdfundingContract} setMessage={setMessage} />
        </>
      )}
    </div>
  );
}

export default App;