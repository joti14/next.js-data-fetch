import React from 'react';

// const getPosts = async() => {
//     try{
//         const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//         return res.json();
//     }
//     catch(err) {
//         throw new Error('Failed to fetch posts');
//     }
// }

const getPosts = async() => {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');

    if(!res.ok){
        throw new Error('Failed to fetch posts');
    }
    return await res.json();
}

const PostsPage = async() => {
    // const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    // const posts = await res.json();

    const posts = await getPosts();
    return (
        <div>
            posts are coming soon: {posts.length}
        </div>
    );
};

export default PostsPage;