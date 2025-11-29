import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IContent extends Document {
  userId: mongoose.Types.ObjectId;
  type: 'text' | 'image';
  content?: string;
  imageURL?: string;
  title: string;
  createdAt: Date;
}

const ContentSchema: Schema<IContent> = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  type: {
    type: String,
    enum: ['text', 'image'],
    required: true,
  },
  content: {
    type: String,
  },
  imageURL: {
    type: String,
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Content: Model<IContent> = mongoose.models.Content || mongoose.model<IContent>('Content', ContentSchema);

export default Content;
