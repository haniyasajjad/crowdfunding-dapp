import { useState, useEffect } from 'react';
import { ethers } from 'ethers';

function CampaignList({ account, crowdfundingContract, setMessage }) {
  const [campaigns, setCampaigns] = useState([]);

  const fetchCampaigns = async () => {
    try {
      const count = await crowdfundingContract.getCampaignCount();
      const campaignList = [];
      for (let i = 0; i < count; i++) {
        const campaign = await crowdfundingContract.getCampaign(i);
        campaignList.push({
          id: i,
          creator: campaign[0],
          title: campaign[1],
          description: campaign[2],
          goal: ethers.formatEther(campaign[3]),
          fundsRaised: ethers.formatEther(campaign[4]),
          active: campaign[5],
          withdrawn: campaign[6],
        });
      }
      setCampaigns(campaignList);
    } catch (error) {
      setMessage(`Error fetching campaigns: ${error.message}`);
    }
  };

  const contribute = async (campaignId) => {
    try {
      const amount = prompt('Enter contribution amount (ETH):');
      if (amount) {
        const tx = await crowdfundingContract.contribute(campaignId, {
          value: ethers.parseEther(amount),
        });
        await tx.wait();
        setMessage(`Contributed ${amount} ETH to campaign ${campaignId}`);
        fetchCampaigns();
      }
    } catch (error) {
      setMessage(`Error contributing: ${error.message}`);
    }
  };

  const withdraw = async (campaignId) => {
    try {
      const tx = await crowdfundingContract.withdrawFunds(campaignId);
      await tx.wait();
      setMessage(`Funds withdrawn from campaign ${campaignId}`);
      fetchCampaigns();
    } catch (error) {
      setMessage(`Error withdrawing funds: ${error.message}`);
    }
  };

  useEffect(() => {
    if (crowdfundingContract) {
      fetchCampaigns();
    }
  }, [crowdfundingContract]);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Campaigns</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {campaigns.map((campaign) => (
          <div key={campaign.id} className="border p-4 rounded shadow">
            <h3 className="text-lg font-semibold">{campaign.title}</h3>
            <p>{campaign.description}</p>
            <p>Goal: {campaign.goal} ETH</p>
            <p>Raised: {campaign.fundsRaised} ETH</p>
            <p>Creator: {campaign.creator}</p>
            <p>Status: {campaign.active ? 'Active' : campaign.withdrawn ? 'Withdrawn' : 'Completed'}</p>
            {campaign.active && (
              <button
                onClick={() => contribute(campaign.id)}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mt-2"
              >
                Contribute
              </button>
            )}
            {!campaign.active && !campaign.withdrawn && campaign.creator === account && (
              <button
                onClick={() => withdraw(campaign.id)}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mt-2"
              >
                Withdraw Funds
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CampaignList;