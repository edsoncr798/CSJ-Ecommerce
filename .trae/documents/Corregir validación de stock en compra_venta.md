## Objetivo
Evitar que se cree una orden con cantidades superiores al stock disponible y alinear web/móvil.

## Cambios concretos
1. Validación previa a crear orden (web y móvil):
   - En `components/checkOut/checkoutContent.vue` y `components/checkOut/MobileCheckoutContent.vue`, antes de `insertOrder(orderData)`:
     - Ejecutar `await cartStore.syncStockFromAPI()` (`components/cart/cart.store.ts:146–213`).
     - Ejecutar `const { valid, invalidItems } = await cartStore.validateStockAvailability()` (`components/cart/cart.store.ts:70–99`).
     - Si `!valid`: mostrar mensaje y bloquear el flujo. Ofrecer ajuste automático.
2. Ajuste automático de cantidades:
   - Invocar `await cartStore.adjustQuantitiesToStock(invalidItems.map(i => ({ productId: i.productId, availableStock: i.availableStock })))` (`components/cart/cart.store.ts:100–142`).
   - Mostrar resumen de ajustes y solicitar confirmación para reintentar.
3. Filtrar ítems enviados al backend:
   - En el `computed orderData` de ambos componentes, mapear solo `cartProducts.value.filter(p => p.status === 'active' && p.quantity > 0)` (`checkoutContent.vue:139–154`, `MobileCheckoutContent.vue:224–239`).
4. Robustecer cálculo de stock disponible en el cliente:
   - Donde se calcula `availableStock`, usar `Math.max(0, StockFisico - StockPorEntregar)` (aplica en `validateStockAvailability` y `syncStockFromAPI`).
5. UX/guardas:
   - Añadir `isValidatingStock` para deshabilitar el botón de pagar mientras valida.
   - Revalidar al volver del flujo de pago si el carrito cambió.

## Recomendación backend (no incluido en repo)
- Validar y reservar stock en `/order/new` de forma transaccional. Responder con errores por ítem si excede el disponible.

## Pruebas
- Carrito con cantidad > stock, stock = 0 y cambios de stock durante el flujo.
- Confirmar que no se envía ninguna orden si hay desajustes y que, tras ajuste, `orderData` solo contiene ítems válidos.

Confirma para proceder con la implementación y pruebas.