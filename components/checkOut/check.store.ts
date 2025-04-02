
const state = reactive({
    isOpenModalNewAddress: false,
    isOpenModalVisaPayment: false,
    isInvoceDataModalOpen: false
});


const getters = {
    getIsOpenModalNewAddress: () => state.isOpenModalNewAddress,
    getIsOpenModalVisaPayment: () => state.isOpenModalVisaPayment,
    getIsInvoceDataModalOpen: () => state.isInvoceDataModalOpen
};

const actions = {
    setIsOpenModalNewAddress: (isOpen: boolean) => state.isOpenModalNewAddress = isOpen,
    setIsOpenModalVisaPayment: (value: boolean) => state.isOpenModalVisaPayment = value,
    setIsInvoceDataModalOpen: (value: boolean) => state.isInvoceDataModalOpen = value
};

export default {
    ...getters,
    ...actions
}