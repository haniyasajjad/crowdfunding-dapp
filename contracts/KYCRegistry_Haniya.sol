// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract KYCRegistry_Haniya {
    address public admin;
    mapping(address => KYCData) public kycData;
    mapping(address => bool) public isVerified;

    struct KYCData {
        string name;
        string cnic;
        bool submitted;
        bool approved;
    }

    event KYCSubmitted(address indexed user, string name, string cnic);
    event KYCApproved(address indexed user, string name);
    event KYCRejected(address indexed user, string name);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can perform this action");
        _;
    }

    constructor() {
        admin = msg.sender;
    }

    function submitKYC(string memory _name, string memory _cnic) external {
        require(!kycData[msg.sender].submitted, "KYC already submitted");
        kycData[msg.sender] = KYCData(_name, _cnic, true, false);
        emit KYCSubmitted(msg.sender, _name, _cnic);
    }

    function approveKYC(address _user) external onlyAdmin {
        require(kycData[_user].submitted, "KYC not submitted");
        require(!kycData[_user].approved, "KYC already approved");
        kycData[_user].approved = true;
        isVerified[_user] = true;
        emit KYCApproved(_user, kycData[_user].name);
    }

    function rejectKYC(address _user) external onlyAdmin {
        require(kycData[_user].submitted, "KYC not submitted");
        require(!kycData[_user].approved, "KYC already approved");
        kycData[_user].submitted = false;
        emit KYCRejected(_user, kycData[_user].name);
    }

    function getKYCStatus(address _user) external view returns (string memory name, string memory cnic, bool submitted, bool approved) {
        KYCData memory data = kycData[_user];
        return (data.name, data.cnic, data.submitted, data.approved);
    }
}