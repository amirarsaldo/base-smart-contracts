const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Token", function () {
  it("should assign the initial supply to the deployer", async function () {
    const [owner] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("Token");
    const initialSupply = ethers.utils.parseUnits("1000", 18);
    const token = await Token.deploy(initialSupply);
    await token.deployed();

    expect(await token.balanceOf(owner.address)).to.equal(initialSupply);
    expect(await token.totalSupply()).to.equal(initialSupply);
  });

  it("should transfer tokens between accounts", async function () {
    const [owner, addr1] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("Token");
    const initialSupply = ethers.utils.parseUnits("1000", 18);
    const token = await Token.deploy(initialSupply);
    await token.deployed();

    await token.transfer(addr1.address, ethers.utils.parseUnits("100", 18));
    expect(await token.balanceOf(addr1.address)).to.equal(ethers.utils.parseUnits("100", 18));
  });
});
