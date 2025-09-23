import mongoose, { Document, Schema } from 'mongoose';

interface IVisitor extends Document {
  ip: string;
  userAgent: string;
  referrer?: string;
  country?: string;
  city?: string;
  device?: string;
  browser?: string;
  os?: string;
  page: string;
  visitedAt: Date;
  sessionId?: string;
  duration?: number;
}

const VisitorSchema = new Schema<IVisitor>({
  ip: {
    type: String,
    required: true,
    trim: true
  },
  userAgent: {
    type: String,
    required: true,
    trim: true
  },
  referrer: {
    type: String,
    trim: true
  },
  country: {
    type: String,
    trim: true
  },
  city: {
    type: String,
    trim: true
  },
  device: {
    type: String,
    trim: true
  },
  browser: {
    type: String,
    trim: true
  },
  os: {
    type: String,
    trim: true
  },
  page: {
    type: String,
    required: true,
    trim: true
  },
  sessionId: {
    type: String,
    trim: true
  },
  duration: {
    type: Number,
    min: 0
  },
  visitedAt: {
    type: Date,
    default: Date.now
  }
});

// Create indexes for analytics queries
VisitorSchema.index({ visitedAt: -1 });
VisitorSchema.index({ ip: 1, visitedAt: -1 });
VisitorSchema.index({ page: 1, visitedAt: -1 });
VisitorSchema.index({ country: 1 });
VisitorSchema.index({ sessionId: 1 });

export default mongoose.model<IVisitor>('Visitor', VisitorSchema);