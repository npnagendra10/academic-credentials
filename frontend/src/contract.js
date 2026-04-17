import { ethers } from "ethers";
import contractABI from "./AcademicCredentialsABI.json";

const contractAddress = "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0";
const localPrivateKey = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"; // Hardhat local account 0
const localRpcUrl = "http://127.0.0.1:8545";

export const getContract = async () => {
  let signer;

  if (typeof window !== "undefined" && window.ethereum) {
    const provider = new ethers.BrowserProvider(window.ethereum);
    await window.ethereum.request({ method: "eth_requestAccounts" });
    signer = await provider.getSigner();
  } else {
    const provider = new ethers.JsonRpcProvider(localRpcUrl);
    signer = new ethers.Wallet(localPrivateKey, provider);
  }

  return new ethers.Contract(contractAddress, contractABI, signer);
};
