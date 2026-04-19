// SPDX-License-Identifier: MIT

pragma solidity ^0.8.2;

contract Demo {
    uint public value;

    function set(uint x) public {
        value = x;
    }
}