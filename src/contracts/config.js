// Contract ABIs (simplified for example)
// Replace with actual ABIs from your compiled contracts
export const CONTRACT_ABIS = {
  token: [
    'function name() view returns (string)',
    'function symbol() view returns (string)',
    'function decimals() view returns (uint8)',
    'function totalSupply() view returns (uint256)',
    'function balanceOf(address) view returns (uint256)',
    'function transfer(address, uint256) returns (bool)',
    'function approve(address, uint256) returns (bool)',
    'function allowance(address, address) view returns (uint256)',
    'function transferFrom(address, address, uint256) returns (bool)',
  ],
  staking: [
    'function stake(uint256) external',
    'function withdraw(uint256) external',
    'function claimReward() external',
    'function getUserStake(address) view returns (uint256, uint256)',
    'function getPendingReward(address) view returns (uint256)',
  ],
  escrow: [
    'function createEscrow(address, uint256, uint256, string) external returns (uint256)',
    'function approveService(uint256) external',
    'function markServiceDelivered(uint256) external',
    'function getEscrowDetails(uint256) view returns (address, address, uint256, uint256, uint8, uint256, string, bool, bool)',
  ],
  reputation: [
    'function getReputationLevel(address) view returns (string)',
    'function getTrustScore(address) view returns (uint256)',
  ],
  dao: [
    'function createProposal(uint8, string, uint256, address) external returns (uint256)',
    'function vote(uint256, bool) external',
    'function executeProposal(uint256) external',
  ],
};

// Contract addresses by network ID
export const CONTRACT_ADDRESSES = {
  // Local development (Ganache)
  1337: {
    token: '0x5FbDB2315678afecb367f032d93F642f64180aa3',
    staking: '0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512',
    escrow: '0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0',
    reputation: '0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9',
    dao: '0xDc64a140Aa3E981100a9becA4E685f962f0cF6C9',
  },
  // Goerli Testnet
  5: {
    token: '0x...', // Add your deployed contract addresses
    staking: '0x...',
    escrow: '0x...',
    reputation: '0x...',
    dao: '0x...',
  },
  // Add other networks as needed
};

// Network names for display
// ... (rest of the code remains the same)
