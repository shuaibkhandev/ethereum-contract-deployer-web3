const {Web3} = require("web3");

const web3 = new Web3("http://127.0.0.1:7545");

const contractAddress = "0x3645874b0760ac0d7456eEe956f7e6A30FCD8CA3";
const contractABI = [
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "x",
				"type": "uint256"
			}
		],
		"name": "set",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "value",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]
// web3.eth.getAccounts().then((acc)=>{
//     // web3.eth.getBalance(acc[0]).then((res)=>{
//     //     console.log(web3.utils.fromWei(res, "ether"))
//     // })
//     web3.eth.sendTransaction({from:acc[0], to:acc[1], value:web3.utils.toWei("25", "ether")})
// });

const contract = new web3.eth.Contract(contractABI, contractAddress);

async function getValue(){
   const value = await contract.methods.value().call();
   console.log(value);

}

async function setValue() {
    const accounts = await web3.eth.getAccounts();
    await contract.methods.set(352).send({
        from: accounts[1],
        gas: 300000
    })
    console.log("value updated");
    
}

// setValue();
getValue();



 
