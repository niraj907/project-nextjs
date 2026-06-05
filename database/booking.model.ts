import mongoose, { Schema, Document, Model } from 'mongoose';
import Event from './event.model';

/**
 * Interface representing the properties of a Booking.
 */
export interface IBooking {
  eventId: mongoose.Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Interface representing the Booking document in Mongoose.
 */
export interface IBookingDocument extends IBooking, Document { }

const bookingSchema = new Schema<IBookingDocument>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Event ID is required'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      validate: {
        validator: (v: string) => {
          // Standard RFC 5322 email validation regex
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        },
        message: (props) => `${props.value} is not a valid email address!`,
      },
    },
  },
  {
    timestamps: true,
  }
);

// Index on eventId to optimize query times for fetching bookings related to an event
bookingSchema.index({ eventId: 1 });

// Pre-save hook: verifies that the referenced eventId corresponds to an existing Event
bookingSchema.pre<IBookingDocument>('save', async function () {
  if (this.isModified('eventId')) {
    const eventExists = await Event.exists({ _id: this.eventId });
    if (!eventExists) {
      throw new Error(`Referenced Event with ID "${this.eventId}" does not exist.`);
    }
  }
});

const Booking: Model<IBookingDocument> =
  mongoose.models.Booking || mongoose.model<IBookingDocument>('Booking', bookingSchema);

export default Booking;
