import { useState, useEffect } from 'react';

function KYCForm({ account, kycContract, setMessage }) {
  const [name, setName] = useState('');
  const [cnic, setCnic] = useState('');
  const [adminAddress, setAdminAddress] = useState('');
  const [kycUser, setKycUser] = useState('');

  const submitKYC = async () => {
    try {
      const tx = await kycContract.submitKYC(name, cnic);
      await tx.wait();
      setMessage(`KYC submitted successfully for ${name}`);
    } catch (error) {
      setMessage(`Error submitting KYC: ${error.message}`);
    }
  };

  const approveKYC = async () => {
    try {
      const tx = await kycContract.approveKYC(kycUser);
      await tx.wait();
      setMessage(`KYC approved for ${kycUser}`);
    } catch (error) {
      setMessage(`Error approving KYC: ${error.message}`);
    }
  };

  const rejectKYC = async () => {
    try {
      const tx = await kycContract.rejectKYC(kycUser);
      await tx.wait();
      setMessage(`KYC rejected for ${kycUser}`);
    } catch (error) {
      setMessage(`Error rejecting KYC: ${error.message}`);
    }
  };

  const checkAdmin = async () => {
    try {
      const admin = await kycContract.admin();
      setAdminAddress(admin);
    } catch (error) {
      setMessage(`Error fetching admin: ${error.message}`);
    }
  };

  useEffect(() => {
    if (kycContract) {
      checkAdmin();
    }
  }, [kycContract]);

  return (
    <div className="p-4 bg-gray-100 rounded shadow">
      <h2 className="text-xl font-bold mb-4">KYC Verification</h2>
      {account && (
        <div>
          <input
            type="text"
            placeholder="Full Name (e.g., Haniya Sajjad)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 mb-2 w-full"
          />
          <input
            type="text"
            placeholder="CNIC"
            value={cnic}
            onChange={(e) => setCnic(e.target.value)}
            className="border p-2 mb-2 w-full"
          />
          <button
            onClick={submitKYC}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Submit KYC
          </button>
        </div>
      )}
      {account === adminAddress && (
        <div className="mt-4">
          <h3 className="text-lg font-semibold">Admin: Approve/Reject KYC</h3>
          <input
            type="text"
            placeholder="User Address"
            value={kycUser}
            onChange={(e) => setKycUser(e.target.value)}
            className="border p-2 mb-2 w-full"
          />
          <button
            onClick={approveKYC}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mr-2"
          >
            Approve KYC
          </button>
          <button
            onClick={rejectKYC}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Reject KYC
          </button>
        </div>
      )}
    </div>
  );
}

export default KYCForm;