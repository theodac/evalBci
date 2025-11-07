import { Request, Response } from 'express';
import { FilterQuery } from 'mongoose';
import { BookModel, BookDocument, BookAttributes } from '../models/book';
import { asyncHandler } from '../utils/asyncHandler';
import { notFound } from '../utils/apiError';

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 12;
const SORTABLE_FIELDS = new Set(['title', 'author', 'publisher', 'pageCount', 'createdAt']);

type GetBooksQuery = {
  page?: string;
  limit?: string;
  search?: string;
  sortBy?: string;
  sortOrder?: string;
};

export const getBooks = asyncHandler(async (req: Request<unknown, unknown, unknown, GetBooksQuery>, res: Response) => {
  const page = Math.max(parseInt((req.query.page as string) ?? `${DEFAULT_PAGE}`, 10), 1);
  const limit = Math.max(parseInt((req.query.limit as string) ?? `${DEFAULT_LIMIT}`, 10), 1);
  const search = (req.query.search as string) ?? '';
  const sortBy = SORTABLE_FIELDS.has((req.query.sortBy as string) ?? '')
    ? (req.query.sortBy as string)
    : 'title';
  const sortOrder = ((req.query.sortOrder as string) ?? 'asc').toLowerCase() === 'desc' ? -1 : 1;

  const filter: FilterQuery<BookDocument> = {};
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { author: { $regex: search, $options: 'i' } },
      { publisher: { $regex: search, $options: 'i' } },
    ];
  }

  const [items, total] = await Promise.all([
    BookModel.find(filter)
      .sort({ [sortBy]: sortOrder })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    BookModel.countDocuments(filter),
  ]);

  res.json({ items, total, page, limit });
});

export const getBookById = asyncHandler(async (req: Request<{ id: string }>, res: Response) => {
  const book = await BookModel.findById(req.params.id).lean();
  if (!book) {
    throw notFound('Book not found');
  }
  res.json(book);
});

export const createBook = asyncHandler(async (req: Request<unknown, unknown, BookAttributes>, res: Response) => {
  const book = await BookModel.create(req.body);
  res.status(201).json(book.toJSON());
});

export const updateBook = asyncHandler(
  async (req: Request<{ id: string }, unknown, Partial<BookAttributes>>, res: Response) => {
  const updated = await BookModel.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).lean();

  if (!updated) {
    throw notFound('Book not found');
  }

  res.json(updated);
  }
);

export const deleteBook = asyncHandler(async (req: Request<{ id: string }>, res: Response) => {
  const deleted = await BookModel.findByIdAndDelete(req.params.id).lean();
  if (!deleted) {
    throw notFound('Book not found');
  }
  res.status(204).send();
});

export const getBookChapters = asyncHandler(async (req: Request<{ id: string }>, res: Response) => {
  const book = await BookModel.findById(req.params.id, { chapters: 1 }).lean();
  if (!book) {
    throw notFound('Book not found');
  }
  res.json(book.chapters ?? []);
});
