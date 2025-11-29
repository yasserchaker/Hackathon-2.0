// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;
import "hardhat/console.sol";
contract TraceAgricole {
    // 1- variables d'états
    struct Lot{
        uint256 lotId;
        address producteur;      // Adresse qui a créé le lot
        string nomProduit;
        string statutActuel;     // Ex: "Récolté", "Transporté", "Vendu"
        uint256 dateCreation;
        uint256 quantiteP;
        //champs recoltées des capteurs IOT
        int256 temperature;
        uint256 humidite;
        string localisation; //pour l'etape de transport
    }

    // mapping
    mapping(string => uint256 ) historique;
    mapping (uint256=>Lot) public lots;
    uint256 public nextLotId = 1; //attribuer un identifiant unique
    
    // 2- évenements
    event LotCree(uint256 indexed lotId, address indexed producteur);
    event LotmisaJour(uint256 indexed lotId, string statutActuel, uint256 quantiteP ,int256  temperature, uint256 humidite, string localisation ,uint256 timestamp);



    // 3- fonctions : logique et action
    function creerLot(string memory _nomProduit, uint256 _quantiteP, int256 _temp, uint256 _humidite, string memory _localisation) public returns (uint256) {
        uint256 nouveaulotId = nextLotId;
        lots[nextLotId] = Lot(
            nextLotId,
            msg.sender,
            _nomProduit,
            "Recolte",
            block.timestamp,
            _quantiteP,
            _temp,
            _humidite,
            _localisation
        );
        emit LotCree(nextLotId, msg.sender );
        nextLotId++;
        return nouveaulotId;
    }

// si le producteur
    function mettreajourLot(uint256 _lotId, string memory _nouveauStatut, uint256 _quantiteP, int256 _temp, uint256 _humidite, string memory _localisation) public{
        // d'abord on doit vérifier que l'appeleur de la fonction est le producteur
        require(lots[_lotId].producteur == msg.sender, "seul le producteur peut mettre a jour");
        lots[_lotId].statutActuel = _nouveauStatut;
        lots[_lotId].quantiteP = _quantiteP;
        lots[_lotId].temperature = _temp;
        lots[_lotId].humidite = _humidite;
        lots[_lotId].localisation = _localisation;
        emit LotmisaJour(_lotId, _nouveauStatut, _quantiteP, _temp, _humidite, _localisation  ,block.timestamp );
    }
    function getNomproduit(uint256 _lotId) public view returns (string memory) {
        return lots[_lotId].nomProduit;
    }
}
    