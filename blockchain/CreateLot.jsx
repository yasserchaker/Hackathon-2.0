import { useState } from "react";
import { ethers } from "ethers";
import TraceAgricoleArtifact from "./TraceAgricole.json"; 


const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; 

function CreateLot() {
  // 1. On stocke les données du formulaire dans le "State" (mémoire du front)
  const [nomProduit, setNomProduit] = useState("");
  const [lieu, setLieu] = useState("");
  const [loading, setLoading] = useState(false);

  // 2. La fonction qui se lance quand on clique sur "CRÉER"
  async function handleCreate(e) {
    e.preventDefault(); // Empêche la page de se recharger
    
    if (!window.ethereum) return alert("Installe Metamask !");
    if (!nomProduit || !lieu) return alert("Remplis les champs stp");

    try {
      setLoading(true);


      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        TraceAgricoleArtifact.abi, 
        signer
      );

      console.log(`Création de : ${nomProduit} à ${lieu}...`);
      
      const transaction = await contract.creerLot(nomProduit, lieu);
      
      await transaction.wait();

      alert(`Succès ! Lot créé. Hash: ${transaction.hash}`);
      
      // Reset du formulaire
      setNomProduit("");
      setLieu("");

    } catch (error) {
      console.error("Erreur:", error);
      alert("Erreur lors de la création (voir console)");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: "20px", border: "1px solid #ddd" }}>
      <h2>🌱 Nouveau Lot Agricole</h2>
      
      <form onSubmit={handleCreate}>
        {/* Champ 1 : Nom du produit */}
        <div style={{ marginBottom: "10px" }}>
          <label>Produit : </label>
          <input
            type="text"
            placeholder="Ex: Tomates Cerises"
            value={nomProduit}
            onChange={(e) => setNomProduit(e.target.value)}
          />
        </div>

        {/* Champ 2 : Lieu */}
        <div style={{ marginBottom: "10px" }}>
          <label>Lieu : </label>
          <input
            type="text"
            placeholder="Ex: Blida - Serre 4"
            value={lieu}
            onChange={(e) => setLieu(e.target.value)}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Création en cours..." : "Enregistrer sur la Blockchain"}
        </button>
      </form>
    </div>
  );
}

export default CreateLot;