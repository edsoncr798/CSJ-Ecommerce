<script setup lang="ts">
interface CardProps {
    number: string;
    name: string;
    validity: string;
    cvv: string;
    isFlipped: boolean;
}

defineProps<CardProps>();
</script>

<template>
    <div class="preview">
        <div class="card" :class="{ flipped: isFlipped }">
            <div class="front">
                <div class="title">TARJETA DEBITO</div>
                <div id="chip" class="flex-c">
                    <span></span><span></span><span></span><span></span><span></span>
                </div>
                <div class="card-number">{{ number }}</div>
                <div class="card-name">{{ name }}</div>
                <div class="validity-box flex-c">
                    <span>VALIDO HASTA</span>
                    <div class="card-validity">{{ validity }}</div>
                </div>
                <div class="logo flex-c">MasterCard</div>
            </div>

            <div class="back">
                <div class="top-text">Lorem ipsum dolor sit amet consectetur adipisicing elit.</div>
                <div class="strip"></div>
                <div class="box flex-c">
                    <div class="signature"></div>
                    <div class="card-cvv">{{ cvv }}</div>
                </div>
                <div class="text">
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aliquid perferendis illum vero,
                        porro totam iure cupiditate ipsum placeat nihil, quibusdam architecto beatae atque ipsam
                        corrupti laudantium? Vel cupiditate laborum id, perspiciatis cumque, eaque inventore
                        molestiae eos a, officia maxime nihil mollitia aut hic quia provident!</p>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error quod accusamus delectus
                        eius rerum cum officiis quisquam impedit placeat temporibus!</p>
                </div>
            </div>
        </div>
    </div>
</template>

<style>

:root {
    --card-height: 180px;
}

.flex-c {
    display: flex;
    justify-content: center;
    align-items: center;
}

.preview {
    perspective: 1000px;
    position: absolute;
    top: 5px;
}

.card {
    width: 350px;
    height: var(--card-height);
    transition: transform 1s;
    transform-style: preserve-3d;
    border-radius: 8px;
}

.flipped,
.preview:hover .card {
    transform: rotateY(-180deg);
}

.front,
.back {
    width: 100%;
    height: 100%;
    position: absolute;
    background: #2c2c2c;
    backface-visibility: hidden;
    border-radius: 8px;
    overflow: hidden;
    color: white;
}

.front::after,
.back::after,
.front::before,
.back::before {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    opacity: 0.5;
}

.front::after {
    background: #1a1a1a;
    border-radius: 0% 0% 0 160px;
    transform: translate(50%, -30%);
    top: 0;
}

.front::before {
    background: #3d3d3d;
    border-radius: 0 160px 0 0;
    transform: translate(-50%, 50%);
}

.title {
    position: absolute;
    right: 0;
    z-index: 1;
    letter-spacing: 1.5px;
    padding: 1rem;
}

#chip {
    top: 10%;
    position: absolute;
    background: #e0ab89;
    width: 15%;
    height: 18%;
    border-radius: 5px;
    margin-left: 15px;
}

#chip span {
    position: absolute;
    background: #e0ab89;
    border: 1px solid black;
}

#chip span:nth-child(1) {
    height: 100%;
    width: 40%;
    border-top: none;
    border-bottom: none;
}

#chip span:nth-child(2) {
    height: 60%;
    width: 40%;
    left: 0;
    border-left: none;
    border-radius: 0 5px 5px 0;
}

#chip span:nth-child(3) {
    height: 60%;
    width: 40%;
    border-right: none;
    border-radius: 5px 0 0 5px;
    right: 0;
}

#chip span:nth-child(4) {
    width: 100%;
    border: none;
    border-bottom: 1px solid black;
}

#chip span:nth-child(5) {
    aspect-ratio: 1/1;
    width: 25%;
    border-radius: 2px;
}

.card-number,
.card-name,
.validity-box {
    position: absolute;
    margin-left: 15px;
}

.card-number {
    top: 42%;
    letter-spacing: 2px;
    font-size: 18px;
    z-index: 1;
}

.card-name {
    bottom: 8%;
    font-size: 14px;
    letter-spacing: 2px;
}

.validity-box {
    left: 40%;
    bottom: 25%;
    width: max-content;
    font-size: 16px;
    z-index: 1;
    letter-spacing: 2px;
}

.validity-box span{
    font-size: 6px;
    letter-spacing: 2px;
    color: #ffffffba;
    width: min-content;
}

.validity-box span::after{
    margin: 0 2px;
    content: '►';
}

.logo {
    position: absolute;
    font-size: 8px;
    width: 20%;
    height: 20%;
    font-weight: bold;
    letter-spacing: 1px;
    bottom: 4%;
    right: 0%;
}

.logo::before,
.logo::after {
    content: '';
    position: absolute;
    width: 50%;
    aspect-ratio: 1/1;
    border-radius: 50%;
}

.logo::before {
    background: rgba(255, 0, 0, 0.525);
    left: 10%
}

.logo::after {
    background: rgba(255, 213, 0, 0.584);
    right: 10%;
}

.back {
    transform: rotateY(-180deg);
    z-index:1;
}

.top-text {
    font-size: 5px;
    padding: 5px 0 1px 5px;
    color: #ffffff99;
}

.strip {
    width: 100%;
    height: 20%;
    background: black;
    position: relative;
    z-index: 1;
}

.box {
    width: 90%;
    height: 20%;
    position: relative;
    background: white;
    margin: 10px auto;
    border-radius: 2px;
    overflow: hidden;
    z-index: 1;
}

.signature {
    width: 85%;
    height: 100%;
    background: repeating-linear-gradient(300deg, #e7e7e7 -2px, #e7e7e7 3px, #cccccc 0px, #cccccc 8px);
}

.card-cvv {
    width: 15%;
    color: black;
    letter-spacing: 2px;
    text-align: center;
}

.text {
    font-size: 6px;
    z-index: 1;
    position: relative;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
    color: #ffffff99;
    padding: 10px;
}

</style>