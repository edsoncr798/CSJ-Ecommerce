import type { ICart, ICartProduct } from "@/module/intarfaces"
import { getProductStock } from "@/services/apiService"

const state = reactive({
    cart: [] as ICart[] ,
    cartProducts: [] as ICartProduct[],
    totalQuantity: 0,
    totalPrice: 0,
    totalWeight: 0,
    isOpenCart: false,
    minAmount: 50,
    isProcessingPayment: false
})

const getters = {
    openCart: () => state.isOpenCart,
    getCart: () => state.cart,
    getCartProducts: () => state.cartProducts,
    getTotalPrice: () => state.totalPrice,
    getTotalAmount: () => state.totalQuantity,
    getMinAmount:  () => state.minAmount,
    getTotalWeight: () => state.totalWeight,
    isProcessingPayment: () => state.isProcessingPayment,
    getActiveProducts: () => state.cartProducts.filter(p => p.status !==
        'processing'),
    getProcessedProducts: () => state.cartProducts.filter(p => p.status ===
        'processing'),
}


const mutations = {
    setIsOpenCart: (isOpenCart: boolean) => state.isOpenCart = isOpenCart,
    setCart: (cart: ICart[]) =>  state.cart = cart,
    setCartProducts: (product: ICartProduct[]) => {
        state.cartProducts = product;
        const activeProducts = product.filter(p => p.status !== 'processing');
        state.totalQuantity = activeProducts.reduce((total, p) => total + p.quantity, 0);
        state.totalPrice = activeProducts.reduce((total, p) => total + (p.price * p.quantity), 0);
        state.totalWeight = activeProducts.reduce((total, p) => total + (p.weight * p.quantity), 0);
    },
    setMinAmount: (amount: number) => state.minAmount = amount,
    setProcessingPayment: (isProcessing: boolean) => state.isProcessingPayment = isProcessing,
    setProductsProcessing: (orderId: string) =>{
        state.cartProducts.forEach(product => {
            if(product.status !== 'processing'){
                product.status = 'processing';
                product.processingOrderId = orderId;
            }
        })
    },
    setProductsActive: () => {
        state.cartProducts.forEach(product => {
            if(product.status === 'processing'){
                product.status = 'active';
                product.processingOrderId = undefined;
            }
        })
    },
    removeProcessing: () => {
        state.cartProducts = state.cartProducts.filter(p => p.status !== 'processing');
    },
    validateStockAvailability: async (): Promise<{
        valid: boolean;
        invalidItems: Array<{productId: number, requestedQuantity: number, availableStock: number}>
    }> => {
        const invalidItems = [];
        
        for (const product of state.cartProducts) {
            if (product.status === 'active') { // Solo validar productos activos
                try {
                    const stockData = await getProductStock(product.id);
                    const availableStock = stockData.StockFisico - stockData.StockPorEntregar;
                    
                    if (product.quantity > availableStock) {
                        invalidItems.push({
                            productId: product.id,
                            requestedQuantity: product.quantity,
                            availableStock: availableStock
                        });
                    }
                } catch (error) {
                    console.error(`Error al validar stock del producto ${product.id}:`, error);
                }
            }
        }
        
        return {
            valid: invalidItems.length === 0,
            invalidItems: invalidItems
        };
    },
    adjustQuantitiesToStock: (invalidItems: Array<{productId: number, availableStock: number}>) => {
        invalidItems.forEach(item => {
            const product = state.cartProducts.find(p => p.id === item.productId);
            if (product) {
                product.quantity = Math.min(product.quantity, item.availableStock);
                product.stock = item.availableStock; // Actualizar stock mostrado
            }
        });
        
        // Recalcular totales
        const activeProducts = state.cartProducts.filter(p => p.status !== 'processing');
        state.totalQuantity = activeProducts.reduce((total, p) => total + p.quantity, 0);
        state.totalPrice = activeProducts.reduce((total, p) => total + (p.price * p.quantity), 0);
        state.totalWeight = activeProducts.reduce((total, p) => total + (p.weight * p.quantity), 0);
    }
}

export default {
    ...getters,
    ...mutations,
}