// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract NFT {
    string public name = "Base NFT";
    string public symbol = "BNFT";
    uint256 public totalSupply;

    mapping(uint256 => address) public ownerOf;
    mapping(address => uint256) public balanceOf;

    event Transfer(address indexed from, address indexed to, uint256 indexed tokenId);

    function mint(address to, uint256 tokenId) external {
        require(to != address(0), "Invalid address");
        require(ownerOf[tokenId] == address(0), "Token already minted");

        ownerOf[tokenId] = to;
        balanceOf[to] += 1;
        totalSupply += 1;

        emit Transfer(address(0), to, tokenId);
    }

    function transferFrom(address from, address to, uint256 tokenId) external {
        require(ownerOf[tokenId] == from, "Not owner");
        require(to != address(0), "Invalid address");

        ownerOf[tokenId] = to;
        balanceOf[from] -= 1;
        balanceOf[to] += 1;

        emit Transfer(from, to, tokenId);
    }
}
