const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  // Deploy KYCRegistry_Haniya
  const KYCRegistry = await hre.ethers.getContractFactory("KYCRegistry_Haniya");
  const kycRegistry = await KYCRegistry.deploy();
  await kycRegistry.waitForDeployment();
  const kycRegistryAddress = await kycRegistry.getAddress();
  console.log("KYCRegistry_Haniya deployed to:", kycRegistryAddress);

  // Deploy Crowdfunding_Haniya with KYCRegistry address
  const Crowdfunding = await hre.ethers.getContractFactory("Crowdfunding_Haniya");
  const crowdfunding = await Crowdfunding.deploy(kycRegistryAddress);
  await crowdfunding.waitForDeployment();
  const crowdfundingAddress = await crowdfunding.getAddress();
  console.log("Crowdfunding_Haniya deployed to:", crowdfundingAddress);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});