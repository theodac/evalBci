import { Router } from 'express';
import {
  createBook,
  deleteBook,
  getBookById,
  getBookChapters,
  getBooks,
  updateBook,
} from '../controllers/bookController';
import { bookCreateValidators, bookUpdateValidators } from '../validators/bookValidators';
import { validateRequest } from '../middleware/validateRequest';

const router = Router();

router.get('/', getBooks);
router.get('/:id', getBookById);
router.get('/:id/chapters', getBookChapters);
router.post('/', bookCreateValidators, validateRequest, createBook);
router.put('/:id', bookUpdateValidators, validateRequest, updateBook);
router.delete('/:id', deleteBook);

export default router;
