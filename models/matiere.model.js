const mongoose = require('mongoose');

const matiereSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  image: { type: String },
  professeur: { type: String },
  photoProf: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Matiere', matiereSchema);