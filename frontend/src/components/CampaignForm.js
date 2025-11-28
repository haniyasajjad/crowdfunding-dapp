import { useState } from 'react';
import { ethers } from 'ethers';

function CampaignForm({ account, crowdfundingContract, setMessage }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [goal, setGoal] = useState('');

  const createCampaign = async () => {
    try {
      const tx = await crowdfundingContract.createCampaign(title, description, ethers.parseEther(goal));
      await tx.wait();
      setMessage(`Campaign "${title}" created successfully`);
    } catch (error) {
      setMessage(`Error creating campaign: ${error.message}`);
    }
  };

  return (
    <div className="p-4 bg-gray-100 rounded shadow mt-4">
      <h2 className="text-xl font-bold mb-4">Create Campaign</h2>
      <input
        type="text"
        placeholder="Campaign Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <textarea
        placeholder="Campaign Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <input
        type="number"
        placeholder="Funding Goal (ETH)"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <button
        onClick={createCampaign}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Create Campaign
      </button>
    </div>
  );
}

export default CampaignForm;