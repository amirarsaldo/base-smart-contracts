# Deployment Guide

This document covers the basic deployment flow for the Base Smart Contracts repository.

## Prerequisites

- Node.js and npm installed
- Hardhat installed in the project

## Deploying

1. Install dependencies:
   ```bash
   npm install --save-dev hardhat @nomiclabs/hardhat-ethers ethers chai
   ```
2. Run deployment:
   ```bash
   npx hardhat run scripts/deploy.js --network localhost
   ```

## Contracts

- `Token.sol` — ERC-20 style token
- `NFT.sol` — simple non-fungible token
- `Vault.sol` — ERC-20 token vault
