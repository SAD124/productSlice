import axios from 'axios';
import React from 'react'

const api_url = "https://fakestoreapi.com/products";

export const fetchProducts = async () =>{
    try {
        const response = await axios.get(api_url);
        return response.data
    } catch (error) {
        console.error("Error fetching products:", error);        
    }
}