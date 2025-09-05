const mongoose = require('mongoose');
const { Schema } = mongoose;

const GroupSessionSchema = new Schema({
  title: String,
  subject: String,
  start: Date,
  end: Date,
  createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
  participants: [
    {
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    status: {
      type :String,
      enum: ['pending', 'accepted', 'declined'],
      default : 'pending',
    },
    }
  ],

  status: { type: String, default: 'scheduled' }
});


module.exports = mongoose.model('GroupSession', GroupSessionSchema);