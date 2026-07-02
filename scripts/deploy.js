const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);

  const Token = await hre.ethers.getContractFactory("Token");
  const token = await Token.deploy(hre.ethers.utils.parseUnits("1000000", 18));
  await token.deployed();
  console.log("Token deployed to:", token.address);

  const NFT = await hre.ethers.getContractFactory("NFT");
  const nft = await NFT.deploy();
  await nft.deployed();
  console.log("NFT deployed to:", nft.address);

  const Vault = await hre.ethers.getContractFactory("Vault");
  const vault = await Vault.deploy(token.address);
  await vault.deployed();
  console.log("Vault deployed to:", vault.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
