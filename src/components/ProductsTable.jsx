import React, { useRef, useState } from 'react'
import { RiDeleteBin2Line } from 'react-icons/ri';

export default function ProductsTable() {

    // const products = [
    //     { proName: "item1", proPrice: 200 },
    //     { proName: "item2", proPrice: 300 },
    //     { proName: "item3", proPrice: 400 },
    // ]

    const [products, setProducts] = useState([
        { proName: "item1", proPrice: 200 },
        { proName: "item2", proPrice: 300 },
        { proName: "item3", proPrice: 400 },
    ])

    // hook useRef
    let proNameInput = useRef();
    let proPriceInput = useRef();

    const addProduct = () => {
        let product = {
            proName: proNameInput.current.value,
            proPrice: Number(proPriceInput.current.value)
        }
        let copy = [...products]
        copy.push(product)
        setProducts(copy);
    }

    const deleteItem = (selectedIndex) => {
        let copy = [...products];
        copy.splice(selectedIndex, 1);
        setProducts(copy);
    }


    return (
        <>
            <input ref={proNameInput} type="text" placeholder="product name" className="input" />
            <input ref={proPriceInput} type="text" placeholder="product price" className="input" />
            <button className='btn btn-primary' onClick={() => {
                addProduct()
            }}>Add Product</button>
            <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            products.map((el, index) => {
                                return (
                                    <tr key={index}>
                                        <th>{index + 1}</th>
                                        <td>{el.proName}</td>
                                        <td>{el.proPrice}</td>
                                        <td>
                                            <button className='btn btn-error' onClick={() => {
                                                deleteItem(index)
                                            }}><RiDeleteBin2Line /></button>
                                        </td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>
            </div>
        </>
    )
}
