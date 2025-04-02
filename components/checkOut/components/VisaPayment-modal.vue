<script setup lang="ts">
import checkStore from '../check.store';
import DebitCard from './DebitCard.vue';


// Valores por defecto para mostrar en la tarjeta
const defaultCardData = {
    number: '0000 0000 0000 0000',
    name: 'NOMBRE APELLIDO',
    validity: '00/00',
    cvv: '000'
};

// Estado reactivo para los valores de la tarjeta
const cardData = ref({
    number: '',
    name: '',
    validity: '',
    cvv: ''
});

// Computed properties para mostrar valores por defecto cuando estén vacíos
const displayCardData = computed(() => ({
    number: cardData.value.number || defaultCardData.number,
    name: cardData.value.name || defaultCardData.name,
    validity: cardData.value.validity || defaultCardData.validity,
    cvv: cardData.value.cvv || defaultCardData.cvv
}));

// Estado para controlar el volteo de la tarjeta
const isFlipped = ref(false);

const handleCvvFocus = (value: boolean) => {
    isFlipped.value = value;
};

const isOpen = computed({
    get: () => checkStore.getIsOpenModalVisaPayment(),
    set: (newValue) => {
        checkStore.setIsOpenModalVisaPayment(newValue)
    }
});


const confirmAddress = () => {
    isOpen.value = false;
}

</script>


<template>
    <el-dialog
        width="500"
        style="height: 700px;"
        align-center
    >
        <div class="main-container flex-c">
            <div class="content-box flex-c">
                <DebitCard v-bind="displayCardData" :is-flipped="isFlipped"/>
                <CheckOutComponentsCardForm v-model:card-data="cardData" @cvv-focus="handleCvvFocus"/>
            </div>
        </div>
        <template #footer>
          <div class="dialog-footer">
              <el-button @click="isOpen = false">Cancel</el-button>
              <el-button type="primary" @click="confirmAddress">
                  Confirm
              </el-button>
          </div>
      </template>
    </el-dialog>
</template>



<style scoped>
:root {
    --card-height: 180px;
}

.flex-c {
    display: flex;
    justify-content: center;
    align-items: center;
}

.main-container {
    min-width: 450px;
}

.content-box {
    position: relative;
    
    height: 605px;
    font-family: 'Calibri';
    align-items: flex-end;
}


</style>