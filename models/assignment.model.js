const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  dateDeRendu: { type: Date, required: true },
  rendu: { type: Boolean, default: false },
  auteur: { type: String, required: true },
  matiere: { type: String, required: true },
  note: { type: Number, min: 0, max: 20, default: null },
  remarques: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Assignment', assignmentSchema);