const fs = require("fs");
const {Web3} = require("web3");
const solc = require("solc");

const mySmartContract = fs.readFileSync("./demo.sol").toString();
const web3 = new Web3("HTTP://127.0.0.1:7545");

const input = {
  language: "Solidity",
  sources: {
    "demo.sol": {
      content: mySmartContract,
    },
  },
  settings: {
    evmVersion: "paris",
    outputSelection: {
      "*": {
        "*": ["abi", "evm.bytecode"],
      },
    },
  },
};


const output = JSON.parse(solc.compile(JSON.stringify(input)));

// get ABI + bytecode
const contractFile = output.contracts["demo.sol"]["Demo"];
const abi = contractFile.abi;
const bytecode = contractFile.evm.bytecode.object;
const contract = new web3.eth.Contract(abi);



// Deploy to Ganache
async function deploy() {
  const accounts = await web3.eth.getAccounts();

  const deployed = await contract.deploy({
    data: bytecode,
  }).send({
    from: accounts[0],
    gas: 5000000,
  })

  console.log("Contract deployed at:", deployed.options.address);

}

deploy();