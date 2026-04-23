const mongoose = require('mongoose');
const Assignment = require('./models/assignment.model');
const data = require('./assignments.json');
require('dotenv').config();

const matieres = ['Base de données', 'Technologies Web', 'Angular', 'Node.js', 'MongoDB', 'Grails', 'Power-BI'];

const cleaned = data.map(item => ({
  nom: item.nom || 'Devoir sans titre',
  auteur: item.auteur || 'Auteur inconnu',
  matiere: item.matiere && item.matiere.trim() !== '' 
    ? item.matiere 
    : matieres[Math.floor(Math.random() * matieres.length)],
  dateDeRendu: item.dateDeRendu || new Date(),
  rendu: item.rendu || false,
  note: item.note !== undefined && item.note !== null ? item.note : null,
  remarques: item.remarques || ''
}));

mongoose.connect(process.env.MONGODB_URI).then(async () => {
  console.log('Connecté');
  await Assignment.deleteMany({});
  console.log('Collection vidée');
  await Assignment.insertMany(cleaned);
  console.log(`✅ ${cleaned.length} assignments importés !`);
  process.exit();
}).catch(err => console.error(err));