import { ethers } from "ethers";
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
const alice = await provider.getSigner(0);
const bob = ethers.Wallet.createRandom().connect(provider);
const tx = await alice.sendTransaction({
to: "0x70997970c51812dc3a010c7d01b50e0d17dc79c8", value: ethers.parseEther("0.5") });
const recu = await tx.wait();
console.log("Bloc", recu.blockNumber, "Gaz", recu.gasUsed);
console.log(ethers.formatEther(await provider.getBalance(bob.address)));
console.log(await provider.getTransactionCount(alice.address));