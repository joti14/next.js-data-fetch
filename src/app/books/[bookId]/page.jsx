import Link from 'next/link';
import React from 'react';

export const generateStaticParams = async() => {
    const res = await fetch('http://localhost:5000/books');
    const books = await res.json();

    // [1, 2, 3, 4] -> wrong
    // [{bookId: 1}, {bookId: 2},...] -> correct

    return books.slice(1, 3).map(book => ({bookId: book.id}));
}

const BookDetailsPage = async ({ params }) => {
    const { bookId } = await params;

    const res = await fetch(`http://localhost:5000/books/${bookId}`);
    const { title, author, category, rating, price } = await res.json();
    return (
        <div>
            <h2>Book detail: {bookId}</h2>
            <div className='card card-sm shadow-sm flex justify-center items-center'>
                <div className='card-body'>
                    <h3>{title}</h3>
                    <p>{author}</p>
                    <p>{category}</p>
                    <p>{rating}</p>
                    <p>${price}</p>
                </div>
            </div>

            <Link href={'/books'} className='flex justify-center'>
                <button className='btn btn-primary'>Go Back</button>
            </Link>
        </div>
    );
};

export default BookDetailsPage;