
const state = reactive({
    isOpenModalNewAddress: false,
    isOpenModalVisaPayment: false,
    isInvoceDataModalOpen: false,
    isOpenModalConfirmOrder: false,
    isOpenModalKashioPayment: false,
    selectedPaymentType: 0,
});


const getters = {
    getIsOpenModalNewAddress: () => state.isOpenModalNewAddress,
    getIsOpenModalVisaPayment: () => state.isOpenModalVisaPayment,
    getIsInvoceDataModalOpen: () => state.isInvoceDataModalOpen,
    getIsOpenModalConfirmOrder: () => state.isOpenModalConfirmOrder,
    getIsOpenModalKashioPayment: () => state.isOpenModalKashioPayment,
    getSelectedPaymentType: () => state.selectedPaymentType,
};

const actions = {
    setIsOpenModalNewAddress: (isOpen: boolean) => state.isOpenModalNewAddress = isOpen,
    setIsOpenModalVisaPayment: (value: boolean) => state.isOpenModalVisaPayment = value,
    setIsInvoceDataModalOpen: (value: boolean) => state.isInvoceDataModalOpen = value,
    setIsOpenModalConfirmOrder: (value: boolean) => state.isOpenModalConfirmOrder = value,
    setIsOpenModalKashioPayment: (value: boolean) => state.isOpenModalKashioPayment = value, 
    setSelectedPaymentType: (value: number) => state.selectedPaymentType = value
};

export default {
    ...getters,
    ...actions
}