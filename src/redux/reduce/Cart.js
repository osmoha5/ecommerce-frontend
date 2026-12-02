import {createSlice} from '@reduxjs/toolkit'

const cartSlice =  createSlice({
    name: 'cart',
    initialState:{
        items:[],
        totalPrice: 0,
        totalQuantity:0
    },
    reducers:{
        addTocart:(state,action)=>{
            const existItem = state.items.find((item)=>item._id === action.payload._id)
            if(existItem){
                existItem.quantity += 1
            }else{
                
            
            state.items.push({...action.payload, quantity: 1})
            }
        },
        removeItemFromCart:(state, action)=>{
            state.items = state.items.filter((items)=>items._id !=action.payload._id)
        },
        increment: (state,action)=>{
            const existItem = state.items.find((item)=>item._id === action.payload._id)
             if(existItem){
                existItem.quantity += 1
            }

        },
         decrement: (state,action)=>{
            const existItem = state.items.find((item)=>item._id === action.payload._id)
             if(existItem && existItem.quantity > 1){
                existItem.quantity -= 1
            }

        },
        calculateTotalQuantity: (state)=>{
            let qty = 0
            state.items.forEach((item)=>[
                qty += item.quantity
            ])
            state.totalQuantity = qty
        },
        calculateTotalPrice: (state)=>{
            let price = 0
            state.items.forEach((item)=>{
                price += item.price * item.quantity
            })
            state.totalPrice = price
        },
        clearCart: (state)=>{
            state.items = []
            state.totalPrice = 0
            state.totalQuantity = 0
        }
   
        
    }
})

export const {addTocart, removeItemFromCart,increment,decrement,calculateTotalQuantity,calculateTotalPrice,clearCart}= cartSlice.actions
export default cartSlice.reducer