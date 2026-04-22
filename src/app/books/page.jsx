import BookCard from '@/components/BookCard';
import React from 'react';

const getBooks = async() => {
    // const res = await fetch('http://localhost:5000/books', {cache: 'no-store'});
    // const res = await fetch('http://localhost:5000/books', {cache: 'force-cache'});
    const res = await fetch('http://localhost:5000/books', {next: {revalidate: 10}});
    return res.json();
}

const BooksPage = async() => {
    const books = await getBooks();
    return (
        <div>
            <h2>Books: {books.length}</h2>
            <div className='grid grid-cols-3 gap-5'>
                {
                    books.map((book) => <BookCard key={book.id} book={book} />)
                }
            </div>
        </div>
    );
};

export default BooksPage;