export interface Book {
  _id?: string;
  id?: number;
  title: string;
  author: string;
  isbn: string;
  publicationYear: number;
  genre: string;
  description?: string;
  price: number;
  stock: number;
  coverImage?: string;
  image?: string;
  category?: string;
}

export interface BookCreate {
  title: string;
  author: string;
  isbn: string;
  publicationYear: number;
  genre: string;
  description?: string;
  price: number;
  stock: number;
  coverImage?: string;
}
