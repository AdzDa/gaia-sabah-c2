const CART_ACTIONS = {
    ADD_ITEM: 'ADD_ITEM',
    REMOVE_ITEM: 'REMOVE_ITEM',
    UPDATE_QUANTITY: 'UPDATE_QUANTITY',
    CLEAR_CART: 'CLEAR_CART',
    APPLY_COUPON: 'APPLY_COUPON',
    SET_SHIPPING_METHOD: 'SET_SHIPPING_METHOD',
    SET_SHIPPING_COST: 'SET_SHIPPING_COST'
};

const initialCartState = {
    items: [],
    totalAmount: 0,
    coupon: 0,
    shippingMethod: 'standard',
    shippingCost: 0,
    taxRate: 0
};


const products = [
    {
        id: 1,
        name: 'Laptop',
        price: 999.99,
        description: 'A high-performance laptop suitable for all your computing needs.'
    },
    {
        id: 2,
        name: 'Smartphone',
        price: 699.99,
        description: 'A sleek smartphone with the latest features and a stunning display.'
    },
    {
        id: 3,
        name: 'Headphones',
        price: 199.99,
        description: 'Noise-cancelling headphones for an immersive audio experience.'
    },
    {
        id: 4,
        name: 'Smartwatch',
        price: 249.99,
        description: 'A stylish smartwatch to keep you connected on the go.'
    }
];

export { CART_ACTIONS, initialCartState, products };