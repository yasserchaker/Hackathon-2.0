const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("TraceAgricoleModule", (m) => {
  // Attention: Le nom ici ("TraceAgricole") doit être IDENTIQUE 
  // au nom de votre "contract TraceAgricole" dans le fichier .sol
  const trace = m.contract("TraceAgricole");

  return { trace };
});