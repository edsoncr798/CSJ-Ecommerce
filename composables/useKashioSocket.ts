import { useNuxtApp } from "nuxt/app";

export function useKashioSocket() {
  const { $socket } = useNuxtApp();
  const isConnected = ref(false);

  const connect = () => {
    if ($socket && !($socket as any).connected) {
      ($socket as any).connect();
      console.log('Socket conectado', $socket);
    }
  };

  const joinPaymentRoom = (orderId: number) => {
    console.log('Joining room with order_id:', orderId);
    ($socket as any).emit('join-payment-room', orderId);
  };

  const onPaymentStatus = (orderId: number, callbacks: {
    onSuccess: (data: any) => void;
    onError: (message: string) => void;
  }) => {
    ($socket as any).on('payment-status', (data: {
      order_id: string;
      success: boolean;
      message: string;
      status: string;
      payment_method: string;
      transaction_id: string;
    }) => {
      console.log('Evento payment-status recibido:', data);
      
      const receivedOrderId = parseInt(data.order_id);
      console.log('Comparando order_ids:', {
        'data.order_id (original)': data.order_id,
        'data.order_id (convertido)': receivedOrderId,
        'order_id local': orderId,
        'son iguales?': receivedOrderId === orderId
      });
      
      if (receivedOrderId === orderId) {
        if (data.success) {
          callbacks.onSuccess(data);
        } else {
          callbacks.onError(data.message);
        }
      }
    });

    // Debug listeners
    ($socket as any).on('connect', () => {
      console.log('Socket conectado');
      isConnected.value = true;
    });

    ($socket as any).on('disconnect', () => {
      console.log('Socket desconectado');
      isConnected.value = false;
    });
  };

  const cleanup = () => {
    if ($socket) {
      ($socket as any).off('payment-status');
      ($socket as any).disconnect();
    }
  };

  return {
    connect,
    joinPaymentRoom,
    onPaymentStatus,
    cleanup,
    isConnected
  };
}