// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "./KYCRegistry_Haniya.sol";

contract Crowdfunding_Haniya {
    KYCRegistry_Haniya public kycRegistry;
    address public admin;

    struct Campaign {
        address creator;
        string title;
        string description;
        uint256 goal;
        uint256 fundsRaised;
        bool active;
        bool withdrawn;
    }

    Campaign[] public campaigns;

    event CampaignCreated(uint256 indexed campaignId, address creator, string title, uint256 goal);
    event Contributed(uint256 indexed campaignId, address contributor, uint256 amount);
    event Withdrawn(uint256 indexed campaignId, address creator, uint256 amount);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can perform this action");
        _;
    }

    modifier onlyVerified() {
        require(kycRegistry.isVerified(msg.sender) || msg.sender == admin, "KYC not verified");
        _;
    }

    constructor(address _kycRegistry) {
        kycRegistry = KYCRegistry_Haniya(_kycRegistry);
        admin = msg.sender;
    }

    function createCampaign(string memory _title, string memory _description, uint256 _goal) external onlyVerified {
        campaigns.push(Campaign(msg.sender, _title, _description, _goal, 0, true, false));
        emit CampaignCreated(campaigns.length - 1, msg.sender, _title, _goal);
    }

    function contribute(uint256 _campaignId) external payable {
        require(_campaignId < campaigns.length, "Invalid campaign ID");
        Campaign storage campaign = campaigns[_campaignId];
        require(campaign.active, "Campaign is not active");
        require(!campaign.withdrawn, "Funds already withdrawn");
        require(msg.value > 0, "Contribution must be greater than 0");

        campaign.fundsRaised += msg.value;
        if (campaign.fundsRaised >= campaign.goal) {
            campaign.active = false;
        }
        emit Contributed(_campaignId, msg.sender, msg.value);
    }

    function withdrawFunds(uint256 _campaignId) external {
        require(_campaignId < campaigns.length, "Invalid campaign ID");
        Campaign storage campaign = campaigns[_campaignId];
        require(campaign.creator == msg.sender, "Only creator can withdraw");
        require(!campaign.active, "Campaign is still active");
        require(!campaign.withdrawn, "Funds already withdrawn");
        require(campaign.fundsRaised > 0, "No funds to withdraw");

        campaign.withdrawn = true;
        payable(campaign.creator).transfer(campaign.fundsRaised);
        emit Withdrawn(_campaignId, msg.sender, campaign.fundsRaised);
    }

    function getCampaignCount() external view returns (uint256) {
        return campaigns.length;
    }

    function getCampaign(uint256 _campaignId) external view returns (
        address creator,
        string memory title,
        string memory description,
        uint256 goal,
        uint256 fundsRaised,
        bool active,
        bool withdrawn
    ) {
        require(_campaignId < campaigns.length, "Invalid campaign ID");
        Campaign memory campaign = campaigns[_campaignId];
        return (
            campaign.creator,
            campaign.title,
            campaign.description,
            campaign.goal,
            campaign.fundsRaised,
            campaign.active,
            campaign.withdrawn
        );
    }
}