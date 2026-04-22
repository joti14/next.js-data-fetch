import React from 'react';

const BookLoading = () => {
    return (
        <div className='flex justify-center'>
            <h2>Loading Book...</h2>
            <span className="loading loading-spinner text-error"></span>
        </div>
    );
};

export default BookLoading;