import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISchedule extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  generatedContentId: mongoose.Types.ObjectId;
  publishDate: Date;
  status: 'pending' | 'published' | 'failed';
  createdAt: Date;
}

const ScheduleSchema: Schema<ISchedule> = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
  },
  generatedContentId: {
    type: Schema.Types.ObjectId,
    ref: 'Content',
    required: true,
  },
  publishDate: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'published', 'failed'],
    default: 'pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Schedule: Model<ISchedule> = mongoose.models.Schedule || mongoose.model<ISchedule>('Schedule', ScheduleSchema);

export default Schedule;
