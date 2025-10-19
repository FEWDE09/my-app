const { ethers } = require("hardhat");
require("dotenv").config();

async function main() {
  console.log("Deploying CrowdFunding contract...");

  // Get the network and signers
  const network = await ethers.provider.getNetwork();
  console.log("Network:", network.name, "Chain ID:", network.chainId);
  
  const signers = await ethers.getSigners();
  console.log("Available signers:", signers.length);
  
  if (signers.length === 0) {
    throw new Error("No signer available. Check PRIVATE_KEY and network config.");
  }
  
  const deployer = signers[0];
  console.log("Deployer address:", await deployer.getAddress());
  console.log("Deployer balance:", ethers.formatEther(await ethers.provider.getBalance(deployer.address)), "CELO");

  // Get factory bound to signer and deploy
  const CrowdFunding = await ethers.getContractFactory("CrowdFunding", deployer);
  const crowdfunding = await CrowdFunding.deploy();

  await crowdfunding.waitForDeployment();

  const address = await crowdfunding.getAddress();
  console.log("CrowdFunding deployed to:", address);

  // Verify contract on CeloScan (optional)
  if (process.env.CELOSCAN_API_KEY) {
    console.log("Waiting for block confirmations...");
    await crowdfunding.deploymentTransaction().wait(6);
    
    try {
      await hre.run("verify:verify", {
        address: address,
        constructorArguments: [],
      });
      console.log("Contract verified on CeloScan");
    } catch (error) {
      console.log("Verification failed:", error);
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
