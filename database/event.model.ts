import mongoose, { Schema, type Model } from "mongoose"

export interface EventDocument {
  title: string
  slug?: string
  description: string
  overview: string
  image: string
  venue: string
  location: string
  date: string
  time: string
  mode: string
  audience: string
  agenda: string[]
  organizer: string
  tags: string[]
  createdAt?: Date
  updatedAt?: Date
}

const eventSchema = new Schema<EventDocument>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, trim: true },
    description: { type: String, required: true, trim: true },
    overview: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    venue: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    date: { type: String, required: true, trim: true },
    time: { type: String, required: true, trim: true },
    mode: { type: String, required: true, trim: true },
    audience: { type: String, required: true, trim: true },
    agenda: {
      type: [String],
      required: true,
      validate: {
        validator: (items: string[]) =>
          items.length > 0 && items.every((item) => item.trim().length > 0),
        message: "Agenda must contain at least one non-empty item",
      },
    },
    organizer: { type: String, required: true, trim: true },
    tags: {
      type: [String],
      required: true,
      validate: {
        validator: (items: string[]) =>
          items.length > 0 && items.every((item) => item.trim().length > 0),
        message: "Tags must contain at least one non-empty item",
      },
    },
  },
  { timestamps: true }
)

eventSchema.index({ slug: 1 }, { unique: true })

function createSlug(title: string): string {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

function normalizeDate(value: string): string {
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) {
    throw new Error("Event date must be a valid date")
  }

  const isoDate = parsed.toISOString().slice(0, 10)
  if (/^\d{4}-\d{2}-\d{2}$/.test(value) && value !== isoDate) {
    throw new Error("Event date must be a valid calendar date")
  }

  return isoDate
}

function normalizeTime(value: string): string {
  const time = value.trim()
  const twentyFourHour = time.match(/^([01]?\d|2[0-3]):([0-5]\d)$/)
  if (twentyFourHour) {
    return `${twentyFourHour[1].padStart(2, "0")}:${twentyFourHour[2]}`
  }

  const twelveHour = time.match(/^(1[0-2]|0?[1-9]):([0-5]\d)\s*(AM|PM)$/i)
  if (twelveHour) {
    const hour = Number(twelveHour[1]) % 12 + (twelveHour[3].toUpperCase() === "PM" ? 12 : 0)
    return `${String(hour).padStart(2, "0")}:${twelveHour[2]}`
  }

  throw new Error("Event time must use HH:mm or h:mm AM/PM format")
}

eventSchema.pre("save", function () {
  // Regenerate the URL slug only when the title has changed.
  if (this.isModified("title")) {
    const slug = createSlug(this.title)
    if (!slug) throw new Error("Event title cannot produce a valid slug")
    this.slug = slug
  }

  // Store dates as YYYY-MM-DD and times as 24-hour HH:mm strings.
  this.date = normalizeDate(this.date)
  this.time = normalizeTime(this.time)

  this.agenda = this.agenda.map((item) => item.trim())
  this.tags = this.tags.map((tag) => tag.trim())
})

const existingEventModel = mongoose.models.Event as Model<EventDocument> | undefined

export const Event =
  existingEventModel ?? mongoose.model<EventDocument>("Event", eventSchema)
