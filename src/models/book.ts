import mongoose, { Document, Schema } from 'mongoose';

export interface Chapter {
  id: number;
  title: string;
}

export interface BookAttributes {
  title: string;
  author: string;
  coverUrl: string;
  pageCount: number;
  publisher: string;
  previewEmbedHtml?: string;
  chapters?: Chapter[];
}

export interface BookDocument extends Document, Omit<BookAttributes, 'chapters'> {
  chapters: Chapter[];
}

const ChapterSchema = new Schema<Chapter>(
  {
    id: { type: Number, required: true },
    title: { type: String, required: true },
  },
  { _id: false }
);

const BookSchema = new Schema<BookDocument>(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    coverUrl: { type: String, required: true },
    pageCount: { type: Number, required: true, min: 1 },
    publisher: { type: String, required: true, trim: true },
    previewEmbedHtml: { type: String },
    chapters: { type: [ChapterSchema], default: [] },
  },
  { timestamps: true }
);

BookSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret) => {
    ret._id = ret._id.toString();
    delete ret.id;
  },
});

export const BookModel = mongoose.model<BookDocument>('Book', BookSchema);
