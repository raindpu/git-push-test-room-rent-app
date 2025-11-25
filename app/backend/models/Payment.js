const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  tenantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Tenant', required: true },
  roomId: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', required: true },
  amount: { type: Number, required: true },
  paymentDate: { type: Date, required: true },
  paymentMonth: { type: String, required: true },
  paymentMethod: { type: String, enum: ['cash', 'card', 'transfer'], default: 'cash' },
  status: { type: String, enum: ['paid', 'pending', 'overdue'], default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Payment', paymentSchema);