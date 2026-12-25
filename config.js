/* ============================================================
   TOUT CE QUI CHANGE D'UN MARIAGE À L'AUTRE EST ICI.
   Modifie le texte entre guillemets, enregistre, recharge la page.
   ============================================================ */
window.INVITATION = {
  // true = affiche « Exemple de démonstration » et des invités fictifs.
  // Mets false pour un vrai client.
  demo: true,

  mariee: "Mariam",
  marie: "Issa",
  noms: "Mariam Ouédraogo et Issa Kaboré",
  mot: "Avec la bénédiction de nos familles, nous avons la joie de vous inviter à notre mariage.",

  // Année-mois-jourTheure (heure de Ouagadougou)
  debut: "2027-04-10T10:00:00Z",
  fin: "2027-04-10T23:59:00Z",
  reponseAvant: "20 mars 2027",
  ville: "Ouagadougou",

  // Photo du couple, de préférence verticale, avec les visages vers le milieu.
  photo: "images/couple.jpg",
  photoDescription: "Les mariés enlacés dans un jardin fleuri",

  // Votre histoire : 2 à 4 moments, chacun avec sa photo.
  histoire: [
    { annee: "2021", titre: "La rencontre", texte: "Deux places côte à côte au FESPACO. Le film était beau, mais aucun des deux ne se souvient de la fin.", image: "images/histoire-1.jpg" },
    { annee: "2026", titre: "La demande", texte: "Issa est venu avec les aînés et la cola saluer la famille. La réponse a été oui.", image: "images/histoire-2.jpg" },
    { annee: "2027", titre: "Le grand oui", texte: "Nos deux familles n'en font plus qu'une. Il ne manque que vous pour que la fête soit complète.", image: "images/histoire-3.jpg" }
  ],

  programme: [
    { heure: "10 h", titre: "Mariage civil", detail: "Mairie centrale de Ouagadougou" },
    { heure: "12 h 30", titre: "Déjeuner des familles", detail: "Riz gras, poulet bicyclette et bissap, au domicile des Ouédraogo" },
    { heure: "17 h", titre: "Photos au jardin", detail: "Tous les invités sont les bienvenus sur la photo de groupe" },
    { heure: "19 h 30", titre: "Entrée des mariés et dîner", detail: "Aux Jardins de Zogona. Installation des invités à partir de 19 h" },
    { heure: "21 h 30", titre: "Balafon, warba et soirée dansante", detail: "Prévoyez des chaussures confortables" }
  ],

  tenue: {
    titre: "Venez en couleurs",
    texte: "Faso Dan Fani ou tenue de soirée, dans l'une de ces trois couleurs. Le blanc est réservé à la mariée.",
    couleurs: [
      { nom: "Bougainvillier", code: "#a3195b", pour: "Famille de la mariée" },
      { nom: "Mangue", code: "#f7a823", pour: "Famille du marié" },
      { nom: "Bleu paon", code: "#0b6b75", pour: "Amis et collègues" }
    ]
  },

  lieu: {
    nom: "Les Jardins de Zogona",
    adresse: "Quartier Zogona, Ouagadougou",
    repere: "Près du parc Bangr-Weoogo. Suivez les ballons roses à partir du goudron.",
    // Ce que Google Maps doit chercher : une adresse ou "12.3714,-1.5197"
    recherche: "Parc Bangr-Weogo, Ouagadougou"
  },

  // lien : lien de paiement donné par la famille (facultatif, commence par https://)
  cadeaux: [
    { service: "Orange Money", numero: "+226 07 00 00 00", titulaire: "Mariam Ouédraogo", lien: "" },
    { service: "Moov Money", numero: "+226 02 00 00 00", titulaire: "Issa Kaboré", lien: "" }
  ],

  // Numéro WhatsApp qui reçoit les réponses, sans + ni espace : "22670123456".
  // Vide = WhatsApp demande à qui envoyer (pratique pour la démonstration).
  whatsapp: "",

  // Ta signature en bas de page (nom ou agence) : elle ramène d'autres clients. Vide = ligne masquée.
  signature: { texte: "", whatsapp: "" },

  // LISTE EN LIGNE (voir liste-en-ligne/GUIDE.txt)
  // listeEnLigne : adresse de l'application Web Google, qui finit par /exec
  // tableau : adresse du tableau Google Sheets, que seuls les mariés peuvent ouvrir
  // Vides = mode démonstration, les réponses passent par WhatsApp.
  listeEnLigne: "",
  tableau: "",

  // Code de la liste de démonstration (voir LISEZ-MOI : ce n'est pas une vraie protection)
  codeListe: "1234"
};
