
import { parseUnits, formatEther, formatUnits } from "ethers";
import readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function question(message) {
    return new Promise(resolve => rl.question(message, resolve));
}

async function calculerFrais() {

    console.log("=== Ethereum Transaction Fee Calculator ===\n");

    const gaz = BigInt(await question("Gas Used: "));
    const base = await question("Base Fee (gwei): ");
    const priority = await question("Priority Fee (gwei): ");

    // Calcul du prix total du gaz
    const prixTotal = parseUnits(base, "gwei")
                   + parseUnits(priority, "gwei");

    // Calcul des frais
    const frais = gaz * prixTotal;

    console.log("\n=== Transaction Fee Results ===");

    console.log("Gas Used:", gaz.toString());
    console.log("Base Fee:", base, "gwei");
    console.log("Priority Fee:", priority, "gwei");

    console.log("Total Gas Price:",
        formatUnits(prixTotal, "gwei"), "gwei");

    console.log("Frais en wei :", frais.toString());
    console.log("Frais en gwei:", formatUnits(frais, "gwei"));
    console.log("Frais en ETH :", formatEther(frais));

    rl.close();
}

calculerFrais();
