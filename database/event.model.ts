import mongoose, { Schema, Document, Model } from 'mongoose';

/**
 * Interface representing the properties of an Event.
 */
export interface IEvent {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Interface representing the Event document in Mongoose.
 */
export interface IEventDocument extends IEvent, Document { }

const eventSchema = new Schema<IEventDocument>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      validate: {
        validator: (v: string) => v.trim().length > 0,
        message: 'Title cannot be empty',
      },
    },
    slug: {
      type: String,
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      validate: {
        validator: (v: string) => v.trim().length > 0,
        message: 'Description cannot be empty',
      },
    },
    overview: {
      type: String,
      required: [true, 'Overview is required'],
      trim: true,
      validate: {
        validator: (v: string) => v.trim().length > 0,
        message: 'Overview cannot be empty',
      },
    },
    image: {
      type: String,
      required: [true, 'Image is required'],
      trim: true,
      validate: {
        validator: (v: string) => v.trim().length > 0,
        message: 'Image URL cannot be empty',
      },
    },
    venue: {
      type: String,
      required: [true, 'Venue is required'],
      trim: true,
      validate: {
        validator: (v: string) => v.trim().length > 0,
        message: 'Venue cannot be empty',
      },
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
      validate: {
        validator: (v: string) => v.trim().length > 0,
        message: 'Location cannot be empty',
      },
    },
    date: {
      type: String,
      required: [true, 'Date is required'],
      trim: true,
      validate: {
        validator: (v: string) => v.trim().length > 0,
        message: 'Date cannot be empty',
      },
    },
    time: {
      type: String,
      required: [true, 'Time is required'],
      trim: true,
      validate: {
        validator: (v: string) => v.trim().length > 0,
        message: 'Time cannot be empty',
      },
    },
    mode: {
      type: String,
      required: [true, 'Mode is required'],
      trim: true,
      validate: {
        validator: (v: string) => v.trim().length > 0,
        message: 'Mode cannot be empty',
      },
    },
    audience: {
      type: String,
      required: [true, 'Audience is required'],
      trim: true,
      validate: {
        validator: (v: string) => v.trim().length > 0,
        message: 'Audience cannot be empty',
      },
    },
    agenda: {
      type: [String],
      required: [true, 'Agenda is required'],
      validate: {
        validator: (arr: string[]) => arr.length > 0 && arr.every((item) => item.trim().length > 0),
        message: 'Agenda must contain at least one non-empty string item',
      },
    },
    organizer: {
      type: String,
      required: [true, 'Organizer is required'],
      trim: true,
      validate: {
        validator: (v: string) => v.trim().length > 0,
        message: 'Organizer cannot be empty',
      },
    },
    tags: {
      type: [String],
      required: [true, 'Tags are required'],
      validate: {
        validator: (arr: string[]) => arr.length > 0 && arr.every((item) => item.trim().length > 0),
        message: 'Tags must contain at least one non-empty string item',
      },
    },
  },
  {
    timestamps: true,
  }
);

// Add unique index on slug for fast lookup and integrity
eventSchema.index({ slug: 1 }, { unique: true });

/**
 * Converts a string to a URL-friendly slug.
 */
function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[^\w\-]+/g, '') // Remove all non-word characters
    .replace(/\-\-+/g, '-') // Replace multiple - with single -
    .replace(/^-+/, '') // Trim - from start
    .replace(/-+$/, ''); // Trim - from end
}

/**
 * Normalizes input time string to 24-hour HH:MM format.
 * Supports "HH:MM AM/PM", "H AM/PM", "HH:MM:SS", and "HH:MM".
 */
function normalizeTime(timeStr: string): string {
  const trimmed = timeStr.trim().toUpperCase();

  // 1. Check for 12-hour AM/PM format (e.g., "02:30 PM", "2:30 PM", "2 PM")
  const ampmMatch = trimmed.match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/);
  if (ampmMatch) {
    let hours = parseInt(ampmMatch[1], 10);
    const minutes = ampmMatch[2] ? ampmMatch[2] : '00';
    const ampm = ampmMatch[3];

    if (hours < 1 || hours > 12) {
      throw new Error(`Invalid hour in 12-hour format: ${timeStr}`);
    }

    if (ampm === 'PM' && hours < 12) {
      hours += 12;
    } else if (ampm === 'AM' && hours === 12) {
      hours = 0;
    }

    return `${hours.toString().padStart(2, '0')}:${minutes}`;
  }

  // 2. Check for 24-hour format (e.g., "14:30", "14:30:00", "02:30")
  const militaryMatch = trimmed.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
  if (militaryMatch) {
    const hours = parseInt(militaryMatch[1], 10);
    const minutes = militaryMatch[2];

    if (hours < 0 || hours > 23) {
      throw new Error(`Invalid hour in 24-hour format: ${timeStr}`);
    }

    return `${hours.toString().padStart(2, '0')}:${minutes}`;
  }

  throw new Error(
    `Unsupported time format: "${timeStr}". Expected formats: "HH:MM", "HH:MM:SS", or "HH:MM AM/PM".`
  );
}

// Pre-save hook: auto-generates slug, normalizes date and time before saving
eventSchema.pre<IEventDocument>('save', async function (this: IEventDocument) {
  // Regenerate slug only if the title has changed
  if (this.isModified('title')) {
    this.slug = slugify(this.title);
  }

  // Validate and normalize date to ISO format
  if (this.isModified('date')) {
    const parsedDate = new Date(this.date);
    if (isNaN(parsedDate.getTime())) {
      throw new Error(`Invalid date format: ${this.date}`);
    }
    this.date = parsedDate.toISOString();
  }

  // Normalize time to a consistent 24-hour HH:MM format
  if (this.isModified('time')) {
    this.time = normalizeTime(this.time);
  }
});

const Event: Model<IEventDocument> =
  mongoose.models.Event || mongoose.model<IEventDocument>('Event', eventSchema);

export default Event;
