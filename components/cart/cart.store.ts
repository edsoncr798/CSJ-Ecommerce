import type { ICart, ICartProduct } from "@/module/intarfaces"
import { getProductStock } from "@/services/apiService"
import { getFirestore, doc, updateDoc } from 'firebase/firestore'
import profileStorage from '@/components/auth/profile.storage'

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
        // Mantener localStorage en sincronía con el estado actual del carrito
        try {
            localStorage.setItem('carts', JSON.stringify(state.cartProducts));
        } catch (e) {
            console.error('No se pudo sincronizar localStorage con el carrito:', e);
        }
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
                    const availableStock = Math.max(0, stockData.StockFisico - stockData.StockPorEntregar);
                    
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
    adjustQuantitiesToStock: async (invalidItems: Array<{productId: number, availableStock: number}>) => {
        let hasChanges = false;
        const remaining: ICartProduct[] = [];
        invalidItems.forEach(item => {
            const product = state.cartProducts.find(p => p.id === item.productId);
            if (product) {
                const beforeQty = product.quantity;
                const beforeStock = product.stock;
                const safeAvailable = Math.max(0, item.availableStock);
                const nextQty = Math.min(product.quantity, safeAvailable);
                const nextStock = safeAvailable;
                if (nextQty !== beforeQty || nextStock !== beforeStock) {
                    hasChanges = true;
                }
                if (nextQty > 0) {
                    remaining.push({ ...product, quantity: nextQty, stock: nextStock });
                }
            }
        });
        state.cartProducts = state.cartProducts
            .filter(p => !invalidItems.some(i => i.productId === p.id))
            .concat(remaining);
        
        // Recalcular totales
        const activeProducts = state.cartProducts.filter(p => p.status !== 'processing');
        state.totalQuantity = activeProducts.reduce((total, p) => total + p.quantity, 0);
        state.totalPrice = activeProducts.reduce((total, p) => total + (p.price * p.quantity), 0);
        state.totalWeight = activeProducts.reduce((total, p) => total + (p.weight * p.quantity), 0);

        // Persistir cambios solo si hubo cambios
        if (hasChanges) {
            try {
                const userUid = profileStorage.getUsers()?.uid;
                if (userUid) {
                    const db = getFirestore();
                    const cartRef = doc(db, 'carts', userUid);
                    await updateDoc(cartRef, { products: state.cartProducts });
                }
                localStorage.setItem('carts', JSON.stringify(state.cartProducts));
            } catch (err) {
                console.error('Error al persistir ajustes de stock del carrito:', err);
            }
        }
    },

    // Sincroniza stock desde la API y ajusta cantidades si exceden el disponible.
    // Persiste en Firebase/localStorage solo si hubo cambios reales de stock/cantidad.
    syncStockFromAPI: async (): Promise<{ changed: boolean; adjustedCount: number; stockOnlyCount: number; zeroQtyItems: Array<{ id: number; name: string; from: number }> }> => {
        let changed = false;
        let adjustedCount = 0;
        let stockOnlyCount = 0;
        const newProducts: ICartProduct[] = [];
        const zeroQtyItems: Array<{ id: number; name: string; from: number }> = [];

        for (const product of state.cartProducts) {
            if (product.status === 'active') {
                try {
                    const stockData = await getProductStock(product.id);
                    const availableStock = Math.max(0, stockData.StockFisico - stockData.StockPorEntregar);

                    const beforeQty = product.quantity;
                    const beforeStock = product.stock;

                    let nextQty = beforeQty;
                    if (beforeQty > availableStock) {
                        nextQty = availableStock;
                        adjustedCount++;
                    }

                    const nextStock = availableStock;
                    if (beforeStock !== availableStock && beforeQty <= availableStock) {
                        stockOnlyCount++;
                    }

                    if (nextQty <= 0 && beforeQty > 0) {
                        zeroQtyItems.push({ id: product.id, name: product.name, from: beforeQty });
                    }

                    if (nextQty !== beforeQty || nextStock !== beforeStock) {
                        changed = true;
                    }

                    if (nextQty > 0) {
                        newProducts.push({ ...product, quantity: nextQty, stock: nextStock });
                    }
                } catch (error) {
                    console.error(`Error al sincronizar stock del producto ${product.id}:`, error);
                    newProducts.push(product);
                }
            } else {
                newProducts.push(product);
            }
        }

        state.cartProducts = newProducts;

        const activeProducts = state.cartProducts.filter(p => p.status !== 'processing');
        state.totalQuantity = activeProducts.reduce((total, p) => total + p.quantity, 0);
        state.totalPrice = activeProducts.reduce((total, p) => total + (p.price * p.quantity), 0);
        state.totalWeight = activeProducts.reduce((total, p) => total + (p.weight * p.quantity), 0);

        if (changed) {
            try {
                const userUid = profileStorage.getUsers()?.uid;
                if (userUid) {
                    const db = getFirestore();
                    const cartRef = doc(db, 'carts', userUid);
                    await updateDoc(cartRef, { products: state.cartProducts });
                }
                localStorage.setItem('carts', JSON.stringify(state.cartProducts));
            } catch (err) {
                console.error('Error al persistir sincronización de stock del carrito:', err);
            }
        }

        return { changed, adjustedCount, stockOnlyCount, zeroQtyItems };
    }
}

export default {
    ...getters,
    ...mutations,
}
