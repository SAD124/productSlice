import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAllProducts } from '../features/productSlice';

const Product = () => {
    // to transfer data from 1 file to anotehr file
    const dispatch = useDispatch();
    // to get data
    const {products, status} = useSelector((state)=>state.Products)
    console.log(products)
    useEffect(()=>{
        dispatch(fetchAllProducts())
    }, [dispatch])

  return (
    <div>
        {
            status === 'loading' && <h2>Loading...</h2>
        }
        {
            status === 'succeeded' && products.map((product)=>(
                <div key={product.id}>
                    <h3>{product.title}</h3>
                    <p>{product.price}</p>
                </div>
            ))
        }
        {
            status === 'failed' && <h2>Something went wrong!</h2>
        }
    </div>
  )
}

export default Product