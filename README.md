# Academic Credentials DApp

This project contains an academic credentials smart contract and a React front-end UI.

## Project Layout

- `contracts/` - Hardhat smart contract project
  - `contracts/contracts/AcademicCredentials.sol` - Solidity credential contract
  - `contracts/scripts/deploy.js` - deployment script
  - `contracts/package.json` - contract dependencies and scripts
  - `contracts/hardhat.config.js` - Hardhat configuration

- `frontend/` - React UI
  - `frontend/src/contract.js` - contract connection logic
  - `frontend/src/institution.js` - credential issuance form
  - `frontend/src/Verification.js` - credential verification UI
  - `frontend/src/App.js` - main application layout

## Ready and Deployed Condition

- The contract has been deployed locally to:
  - `0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0`
- The front-end has been built successfully.

## How to run locally

1. Start the local Hardhat node:
   ```bash
   cd "c:/Users/devil/OneDrive/Desktop/academic credentials/contracts"
   npm install
   npm run node
   ```

2. In a second terminal, deploy the contract:
   ```bash
   cd "c:/Users/devil/OneDrive/Desktop/academic credentials/contracts"
   npm run deploy
   ```

3. Start the React front-end:
   ```bash
   cd "c:/Users/devil/OneDrive/Desktop/academic credentials/frontend"
   npm install
   npm start
   ```

4. Open the app in your browser and use the UI to issue and verify credentials.

## Notes

- If you redeploy the contract, update `frontend/src/contract.js` with the new deployed address.
- The verification UI now supports on-chain credential verification and displays credential details.
