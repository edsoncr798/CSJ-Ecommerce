<script setup lang="ts">

interface CardFormProps {
  cardData: {
    number: string;
    name: string;
    validity: string;
    cvv: string;
  };
}

const props = defineProps<CardFormProps>();
const emit = defineEmits<{
  (e: 'update:cardData', value: typeof props.cardData): void;
  (e: 'cvvFocus', value: boolean): void;
}>();

const updateCardNumber = (event: Event) => {
    const input = event.target as HTMLInputElement;
    let inputValue = input.value.replace(/\D/g, '');
    let formattedValue = '';
    
    for (let i = 0; i < inputValue.length; i++) {
        if (i > 0 && i % 4 === 0) {
            formattedValue += '\u00A0';
        }
        formattedValue += inputValue[i];
    }
    
    emit('update:cardData', { ...props.cardData, number: formattedValue });
};

const updateCardName = (event: Event) => {
    const input = event.target as HTMLInputElement;
    const inputValue = input.value.replace(/[^A-Z a-z]/g, '');
    emit('update:cardData', { ...props.cardData, name: inputValue });
};

const updateCardValidity = (event: Event) => {
    const input = event.target as HTMLInputElement;
    let inputValue = input.value.replace(/\D/g, '');
    let formattedValue = '';

    for (let i = 0; i < inputValue.length; i++) {
        const digit = parseInt(inputValue[i]);
        if ((i === 0 && digit > 1) || (i === 1 && digit > 2 && parseInt(inputValue[0]) != 0)) {
            break;
        }
        else if (i === 2) {
            formattedValue += '/';
        }
        formattedValue += digit;
    }
    
    emit('update:cardData', { ...props.cardData, validity: formattedValue });
};

const updateCardCvv = (event: Event) => {
    const input = event.target as HTMLInputElement;
    const inputValue = input.value.replace(/\D/g, '');
    emit('update:cardData', { ...props.cardData, cvv: inputValue });
};
</script>

<template>
    <div class="form-container">
        <form>
            <div class="field">
                <label for="number">NUMERO DE TARJETA</label>
                <input 
                    type="text" 
                    id="number" 
                    @input="updateCardNumber"
                    maxlength="19"
                    :value="cardData.number"
                    placeholder="0000 0000 0000 0000"
                >
            </div>
            <div class="field">
                <label for="name">TITULAR DE LA TARJETA</label>
                <input 
                    type="text" 
                    id="name" 
                    @input="updateCardName"
                    maxlength="25"
                    :value="cardData.name"
                    placeholder="NOMBRE APELLIDO"
                >
            </div>
            <section>
                <div class="field">
                    <label for="validity">Valido hasta (MM/YY)</label>
                    <input 
                        type="text" 
                        id="validity" 
                        @input="updateCardValidity"
                        maxlength="5"
                        :value="cardData.validity"
                        placeholder="00/00"
                    >
                </div>
                <div class="field">
                    <label for="cvv">CVV</label>
                    <input 
                        type="text" 
                        id="cvv" 
                        @input="updateCardCvv"
                        @focus="emit('cvvFocus', true)"
                        @blur="emit('cvvFocus', false)"
                        maxlength="3"
                        :value="cardData.cvv"
                        placeholder="000"
                    >
                </div>
            </section>
        </form>
    </div>
</template>

<style>
:root {
    --card-height: 180px;
}

.form-container {
    width: 400px;
    height: 500px;
    padding: 20px;
    border-radius: 10px;
}

.form-container form{
    display: flex;
    flex-direction: column;
    width: 100%;
    transform: translateY(calc(var(--card-height) / 2 + 15px));
    gap: 30px;
}

form section {
    display: flex;
    gap: 10px;
    justify-content: space-between;
}

.field {
    display: flex;
    flex-direction: column;
    margin-bottom: 20px;
    font-size: 12px;
}

input {
    font-size: 16px;
    width: 100%;
    border: none;
    border-bottom: 1px solid #11111142;
    padding: 10px 0 4px;
    background: transparent;
    
    
}

input:focus {
    outline: none;
}
</style>