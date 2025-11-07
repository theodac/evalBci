import { checkSchema } from 'express-validator';

const chapterSchema = {
  in: ['body'],
  optional: { options: { nullable: true } },
  isArray: {
    bail: true,
    errorMessage: 'Chapters must be an array',
  },
};

export const bookCreateValidators = checkSchema({
  title: {
    in: ['body'],
    notEmpty: {
      bail: true,
      errorMessage: 'Title is required',
    },
    isString: {
      errorMessage: 'Title must be a string',
    },
    trim: true,
  },
  author: {
    in: ['body'],
    notEmpty: {
      bail: true,
      errorMessage: 'Author is required',
    },
    isString: {
      errorMessage: 'Author must be a string',
    },
    trim: true,
  },
  coverUrl: {
    in: ['body'],
    notEmpty: {
      bail: true,
      errorMessage: 'Cover URL is required',
    },
    isURL: {
      bail: true,
      options: {
        protocols: ['http', 'https'],
      },
      errorMessage: 'Cover URL must be a valid URL',
    },
  },
  pageCount: {
    in: ['body'],
    notEmpty: {
      bail: true,
      errorMessage: 'Page count is required',
    },
    isInt: {
      bail: true,
      options: { min: 1 },
      errorMessage: 'Page count must be an integer greater than or equal to 1',
    },
    toInt: true,
  },
  publisher: {
    in: ['body'],
    notEmpty: {
      bail: true,
      errorMessage: 'Publisher is required',
    },
    isString: {
      errorMessage: 'Publisher must be a string',
    },
    trim: true,
  },
  previewEmbedHtml: {
    in: ['body'],
    optional: { options: { nullable: true } },
    isString: {
      errorMessage: 'Preview embed HTML must be a string',
    },
    custom: {
      options: (value: string) => value.includes('<iframe') && value.includes('</iframe>'),
      errorMessage: 'Preview embed HTML must contain a valid <iframe> element',
    },
  },
  chapters: chapterSchema,
  'chapters.*.id': {
    in: ['body'],
    optional: true,
    isInt: {
      bail: true,
      options: { min: 0 },
      errorMessage: 'Chapter id must be a non-negative integer',
    },
    toInt: true,
  },
  'chapters.*.title': {
    in: ['body'],
    optional: true,
    isString: {
      errorMessage: 'Chapter title must be a string',
    },
    notEmpty: {
      errorMessage: 'Chapter title is required when providing chapters',
    },
    trim: true,
  },
});

export const bookUpdateValidators = checkSchema(
  {
    title: {
      optional: true,
      isString: {
        errorMessage: 'Title must be a string',
      },
      trim: true,
    },
    author: {
      optional: true,
      isString: {
        errorMessage: 'Author must be a string',
      },
      trim: true,
    },
    coverUrl: {
      optional: true,
      isURL: {
        bail: true,
        options: {
          protocols: ['http', 'https'],
        },
        errorMessage: 'Cover URL must be a valid URL',
      },
    },
    pageCount: {
      optional: true,
      isInt: {
        bail: true,
        options: { min: 1 },
        errorMessage: 'Page count must be an integer greater than or equal to 1',
      },
      toInt: true,
    },
    publisher: {
      optional: true,
      isString: {
        errorMessage: 'Publisher must be a string',
      },
      trim: true,
    },
    previewEmbedHtml: {
      optional: { options: { nullable: true } },
      isString: {
        errorMessage: 'Preview embed HTML must be a string',
      },
      custom: {
        options: (value: string) => value.includes('<iframe') && value.includes('</iframe>'),
        errorMessage: 'Preview embed HTML must contain a valid <iframe> element',
      },
    },
    chapters: chapterSchema,
    'chapters.*.id': {
      optional: true,
      isInt: {
        bail: true,
        options: { min: 0 },
        errorMessage: 'Chapter id must be a non-negative integer',
      },
      toInt: true,
    },
    'chapters.*.title': {
      optional: true,
      isString: {
        errorMessage: 'Chapter title must be a string',
      },
      notEmpty: {
        errorMessage: 'Chapter title is required when providing chapters',
      },
      trim: true,
    },
  },
  ['body']
);
