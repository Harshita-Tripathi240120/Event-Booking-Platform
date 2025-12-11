import mongoose from 'mongoose';

const bookingSchema = mongoose.Schema(
  {
    // This links the booking to a specific user
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    // This links the booking to a specific event
    event: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Event',
    },
    seatsBooked: {
      type: Number,
      required: true,
    },
    amountPaid: {
      type: Number,
      required: true,
    },
    paymentStatus: {
      type: String,
      required: true,
      default: 'Completed',
    },
    // This will store the Base64 QR code string for the e-ticket
    ticketQR: {
      type: String,
      required: true,
    },
  },
  {
    // This automatically adds 'createdAt' and 'updatedAt' fields
    timestamps: true,
  }
);

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;

