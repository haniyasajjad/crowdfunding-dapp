const { ethers } = require("ethers");

async function testContract() {
  try {
    // Connect to localhost network
    const provider = new ethers.JsonRpcProvider("http://localhost:8545");
    
    // Get the contract address
    const contractAddress = "0xe7f1725e7734ce288f8367e1bb143e90bb3f0512";
    
    // Check if the contract exists
    const code = await provider.getCode(contractAddress);
    console.log("Contract code length:", code.length);
    console.log("Contract exists:", code !== "0x");
    
    if (code === "0x") {
      console.log("Contract not found at address:", contractAddress);
      return;
    }
    
    // Try to call getCampaignCount
    const abi = [
      "function getCampaignCount() external view returns (uint256)"
    ];
    
    const contract = new ethers.Contract(contractAddress, abi, provider);
    const count = await contract.getCampaignCount();
    console.log("Campaign count:", count.toString());
    
  } catch (error) {
    console.error("Error:", error.message);
  }
}

testContract();
