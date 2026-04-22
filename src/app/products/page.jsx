import Products from '@/components/Products';
import React from 'react';

const getProducts = async () => {
    // const res = await fetch('http://localhost:5000/products', { cache: 'force-cache' });
    // const res = await fetch('http://localhost:5000/products', { cache: 'no-store' });
    const res = await fetch('http://localhost:5000/products', { next: { revalidate: 20 } });
    return res.json();
}

const ProductsPage = async () => {

    const products = await getProducts();

    return (
        <div>
            <h2>Products: {products.length}</h2>
            <div className='grid grid-cols-3 gap-5'>
                {
                    products.map((product) => <Products key={product.id} product={product} />)
                }
            </div>
        </div>
    );
};

export default ProductsPage;