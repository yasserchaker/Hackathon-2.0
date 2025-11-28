const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middleware pour parser le JSON
app.use(express.json());
app.use(cors());

// Base de données temporaire (en mémoire)
const users = [];

// Route d'inscription
app.post('/api/signup', (req, res) => {
  const { name, email, password } = req.body;

  // Vérifier si l'utilisateur existe déjà
  const userExists = users.find(user => user.email === email);
  if (userExists) {
    return res.status(400).json({ message: 'Cet email est déjà utilisé' });
  }

  // Créer un nouvel utilisateur
  const newUser = {
    id: users.length + 1,
    name,
    email,
    password // Dans un vrai projet, il faut hasher le mot de passe!
  };

  users.push(newUser);
  
  res.status(201).json({ 
    message: 'Inscription réussie',
    user: { id: newUser.id, name: newUser.name, email: newUser.email }
  });
});

// Route de connexion
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  // Trouver l'utilisateur
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
  }

  // Créer un token simple (dans un vrai projet, utiliser JWT)
  const token = `token_${user.id}_${Date.now()}`;

  res.json({ 
    message: 'Connexion réussie',
    token,
    user: { id: user.id, name: user.name, email: user.email }
  });
});

// Route pour obtenir tous les utilisateurs (pour test)
app.get('/api/users', (req, res) => {
  res.json(users.map(u => ({ id: u.id, name: u.name, email: u.email })));
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});