## Contexto
- Actualmente se marca `status = 'processing'` y `isProcessingPayment = true` inmediatamente después de crear la orden, sin discriminar método de pago.
- Resultado: la UI de "Procesando tu pedido" y los bloqueos aparecen también para Visa y Contra Entrega.

## Objetivo
- Activar estado de procesamiento y bloqueo SOLO cuando el método de pago sea Kashio.
- Mantener flujos actuales de Visa y Contra Entrega sin mostrar UI de procesamiento.

## Cambios en Checkout Desktop
- Archivo: `components/checkOut/checkoutContent.vue`
- Mover `cartStore.setProductsProcessing(order_id.toString())` y `cartStore.setProcessingPayment(true)` desde `:176-179` a dentro del bloque `if (paymentMethod.value === EPaymentMethod.kashio)` (`~215+`).
- No invocar estas funciones en los bloques de Visa (`~195-213`) ni Contra Entrega (`~189-193`).
- Conservar manejo de errores y reseteo (`setProductsActive`, `setProcessingPayment(false)`) tal como está.

## Cambios en Checkout Mobile
- Archivo: `components/checkOut/MobileCheckoutContent.vue`
- Mover `cartStore.setProductsProcessing(order_id.toString())` y `cartStore.setProcessingPayment(true)` desde `:261-264` a dentro de `if (paymentMethod.value === EPaymentMethod.kashio)` (`~301+`).
- No invocar estas funciones en Visa (`~280-299`) ni Contra Entrega (`~274-278`).
- Mantener reseteos de error (`~361-366`).

## UI del Carrito
- Archivo: `components/cart/CartComponent.vue`
- Sin cambios: el banner "Procesando tu pedido" depende de `isProcessingPayment` y los overlays por producto dependen de `status === 'processing'`.
- Al activar solo en Kashio, el carrito mostrará procesamiento únicamente en ese caso.

## Verificación
- Visa: crear orden → redirección, sin banner ni overlays en carrito.
- Contra Entrega: crear orden → modal de confirmación, sin banner ni overlays.
- Kashio: crear orden → socket y modal Kashio → carrito muestra banner y overlays; al éxito/error/confirmación se limpian estados.

## Opcional (si se desea)
- Ocultar banner si `isProcessingPayment` es true pero no hay productos con `status === 'processing'` (doble guard).