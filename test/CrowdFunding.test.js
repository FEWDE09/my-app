const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("CrowdFunding", function () {
  let crowdfunding;
  let owner;
  let addr1;
  let addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    
    const CrowdFunding = await ethers.getContractFactory("CrowdFunding");
    crowdfunding = await CrowdFunding.deploy();
    await crowdfunding.waitForDeployment();
  });

  describe("Campaign Creation", function () {
    it("Should create a campaign successfully", async function () {
      const title = "Test Campaign";
      const description = "This is a test campaign";
      const imageURI = "https://example.com/image.jpg";
      const goal = ethers.parseEther("1.0"); // 1 CELO
      const endsAt = Math.floor(Date.now() / 1000) + 86400; // 24 hours from now

      await expect(
        crowdfunding.connect(addr1).createCampaign(
          title,
          description,
          imageURI,
          goal,
          endsAt
        )
      ).to.emit(crowdfunding, "CampaignCreated");
    });

    it("Should reject empty title", async function () {
      await expect(
        crowdfunding.connect(addr1).createCampaign(
          "",
          "Description",
          "https://example.com/image.jpg",
          ethers.parseEther("1.0"),
          Math.floor(Date.now() / 1000) + 86400
        )
      ).to.be.revertedWith("Title must not be empty");
    });

    it("Should reject zero goal", async function () {
      await expect(
        crowdfunding.connect(addr1).createCampaign(
          "Title",
          "Description",
          "https://example.com/image.jpg",
          0,
          Math.floor(Date.now() / 1000) + 86400
        )
      ).to.be.revertedWith("Goal must be greater than zero");
    });
  });

  describe("Contributions", function () {
    beforeEach(async function () {
      // Create a campaign first
      await crowdfunding.connect(addr1).createCampaign(
        "Test Campaign",
        "Test Description",
        "https://example.com/image.jpg",
        ethers.parseEther("1.0"),
        Math.floor(Date.now() / 1000) + 86400
      );
    });

    it("Should allow contributions", async function () {
      const contributionAmount = ethers.parseEther("0.1");
      
      await expect(
        crowdfunding.connect(addr2).contribute(0, { value: contributionAmount })
      ).to.emit(crowdfunding, "ContributionMade");
    });

    it("Should reject zero contributions", async function () {
      await expect(
        crowdfunding.connect(addr2).contribute(0, { value: 0 })
      ).to.be.revertedWith("Contribution amount must be greater than zero");
    });
  });

  describe("Campaign Details", function () {
    beforeEach(async function () {
      await crowdfunding.connect(addr1).createCampaign(
        "Test Campaign",
        "Test Description",
        "https://example.com/image.jpg",
        ethers.parseEther("1.0"),
        Math.floor(Date.now() / 1000) + 86400
      );
    });

    it("Should return campaign details", async function () {
      const details = await crowdfunding.getCampaignDetails(0);
      expect(details.title).to.equal("Test Campaign");
      expect(details.description).to.equal("Test Description");
      expect(details.goal).to.equal(ethers.parseEther("1.0"));
    });

    it("Should return all campaigns", async function () {
      const campaigns = await crowdfunding.getAllCampaigns();
      expect(campaigns.length).to.equal(1);
      expect(campaigns[0].title).to.equal("Test Campaign");
    });
  });
});
