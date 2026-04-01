// @ts-nocheck
import userModel from "../models/userModel.js"

// Add products to user cart
const addToCart = async ( req, res ) =>
{
    try {
        const { userId, itemId, size } = req.body
        
        const userData = await userModel.findById( userId )
        let cartData = await userData.cartData;

        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1
            } else
            {
                cartData[itemId][size] = 1
            }
        } else
        {
            cartData[ itemId ] = {}
            cartData[itemId][size] = 1
        }

        await userModel.findByIdAndUpdate( userId, { cartData } )
        
        return res.status( 200 ).json( {
            success: true,
            message: "Added to Cart"
        })

    } catch (error) {
        console.log( error );
        return res.json({success:false,message:error.message})
        
    }
}

// Add update  user cart
const updateCart = async ( req, res ) =>
{
    try {
        const { userid, itemId, size, quantity } = req.body
         
         const userData = await userModel.findById( userId )
        let cartData = await userData.cartData;

        cartData[ itemId ][ size ] = quantity
        
         await userModel.findByIdAndUpdate( userId, { cartData } )
        
        return res.status( 200 ).json( {
            success: true,
            message: "Cart Updated"
        })
    } catch (error) {
        
    } console.log( error );
        return res.json({success:false,message:error.message})
}

// get user cart datauser cart
const getUserCart = async ( req, res ) =>
{
    try {
        const { userId } = req.body
        
           const userData = await userModel.findById( userId )
        let cartData = await userData.cartData;

        return res.status( 200 ).json( {
            success: true,
            cartData
            // cartData: userData.cartData
        })
    } catch (error) {
         console.log( error );
        return res.json({success:false,message:error.message})
    }
}


export
{
    addToCart,updateCart,getUserCart
}