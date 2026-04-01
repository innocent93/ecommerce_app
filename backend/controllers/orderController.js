// @ts-nocheck




// Placing Orders using COD Method


import orderModel from "../models/OrderModel.js"
import userModel from "../models/userModel.js"
import Stripe from "stripe"
import razorpay from 'razorpay'

//global variable,u can use your own country currency
const currency = 'gbp'

const deliveryCharge = 10

//gateway initialize
// const stripe = new Stripe( process.env.STRIPE_SECRET_KEY )

const stripe = Stripe('sk_test_51QH7UoDLOs9Y5KyrXvRfOaRcBMdpidKiuxvcADXcBDfPalQXEkTXrS22msjVPb2Y9k74orcWqFX6zaWFcDbzlMe0001hWe57Nb');

const razorpayInstance = new razorpay( {
    key_id : "rzp_test_yCdJquTC727i5J",
    key_secret : "Juc0iVr70zhj2f7w5n6Qfn9T"
})



const placeOrder = async ( req, res ) =>
{
    try {
        const { userId, items, amount, address } = req.body
        
        const orderData = {
            userId,
            items,
            amount,
            address,
            paymentMethod: "COD",
            payment: false,
            date:Date.now()
        }

        const newOrder = new orderModel( orderData )
        await newOrder.save()

        await userModel.findByIdAndUpdate( userId, { cartData: {} } )
        
        return res.status( 200 ).json( {
            success: true,
            message:" Order Placed"
        })

    } catch (error) {
        console.log( error );
        return res.json( {
            success: false,
            message: error.message
        })
        
    }
}

// Placing Orders using Razor Method


const placeOrderStripe = async ( req, res ) =>
{
    try {
        const { userId, items, amount, address } = req.body

        const { origin } = req.headers;

          const orderData = {
            userId,
            items,
            amount,
            address,
            paymentMethod: "Stripe",
            payment: false,
            date:Date.now()
        }


         const newOrder = new orderModel( orderData )
        await newOrder.save()

        const line_items = items.map( (item) =>
        ({
            price_data: {
                currency: currency,
                product_data: {
                    name:item?.name
                },
                unit_amount:item?.price * 100
            },
            quantity: item?.quantity
        }))

        line_items.push( {
            price_data: {
                currency: currency,
                product_data: {
                    name: 'Delivery Charges'
                },
                unit_amount: deliveryCharge * 100
            },
            quantity: 1
        } )
        
        const session = await stripe.checkout.sessions.create( {
            success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url: `${ origin }/verify?success=false&orderId=${ newOrder._id }`,
            line_items,
            mode:'payment'
        } )
        
        return res.json( {
            success:true,session_url:session.url
        })
    } catch (error) {
          console.log( error );
        return res.json( {
            success: false,
            message: error.message
        })
    }
}

// verify stripe
const verifyStripe = async ( req, res ) =>
{
    try {
        const { orderId, success, userId } = req.body
        
        if (success === 'true') {
            await orderModel.findByIdAndUpdate( orderId, { payment: true } )
            
            await userModel.findByIdAndUpdate( userId, { cartData: {} } )
            
            return res.json( {
                success:true
            })
        } else
        {
            await orderModel.findByIdAndDelete( orderId )
            return res.json( {
                success:false
            })
        }
    } catch (error) {
           console.log( error );
        return res.json( {
            success: false,
            message: error.message
        })
    }
}


// Placing Orders using Stripe Method
const placeOrderRazorpay = async ( req, res ) =>
{
     try {
        const { userId, items, amount, address } = req.body

       

          const orderData = {
            userId,
            items,
            amount,
            address,
            paymentMethod: "Razorpay",
            payment: false,
            date:Date.now()
        }


         const newOrder = new orderModel( orderData )
         await newOrder.save()
         
         const options = {
             amount: amount * 100,
             currency: currency.toUpperCase(),
             receipt:newOrder._id.toString()

         }

         await razorpayInstance.orders.create( options, (error,order) =>
         {
              if (error) {
                  console.log( error );
                  return res.json({success:false,message:error})

             }
             res.json( { success:true,order})
         })

        
       
    } catch (error) {
          console.log( error );
        return res.json( {
            success: false,
            message: error.message
        })
    }
}




//All Orders data for Admin Panel
const allOrders = async ( req, res ) =>
{
    try {
        const orders = await orderModel.find( {} )
        
        return res.json( {
            success:true,orders
        })

    } catch (error) {
              console.log( error );
        return res.json( {
            success: false,
            message: error.message
        })
    }
}
//User Orders for frontend
const userOrders = async ( req, res ) =>
{
    try {
        const { userId } = req.body

        const orders = await orderModel.find( { userId } )
        
        return res.json( { success:true,orders})
    } catch (error) {
            console.log( error );
        return res.json( {
            success: false,
            message: error.message
        })
        
    }
}


//Update orders status from Admin Panel
const updateStatus = async ( req, res ) =>
{
    try {
        const { orderId, status } = req.body
        
        await orderModel.findByIdAndUpdate( orderId, { status } )
        return res.json( {
            success: true,
            message:"Status updated"
        })
    } catch (error) {
           console.log( error );
        return res.json( {
            success: false,
            message: error.message
        })
    }
}

export

{
    placeOrder,
    placeOrderRazorpay,
    placeOrderStripe,
    allOrders,
    updateStatus,
    userOrders,
    verifyStripe
}