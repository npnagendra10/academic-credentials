const hre = require("hardhat");

async function main() {
  const AcademicCredentials = await hre.ethers.getContractFactory("AcademicCredentials");
  const contract = await AcademicCredentials.deploy();
  await contract.waitForDeployment();
  console.log("AcademicCredentials deployed to:", contract.target);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});