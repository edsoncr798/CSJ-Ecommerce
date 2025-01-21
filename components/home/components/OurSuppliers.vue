<script setup lang="ts">

const suppliersImages = [
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408499/UNION_DISTRIBUIDORA_INTERNACIONAL_S.A._-_UNDINTER_numjxf.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408499/SOFTYS_PER%C3%9A_S.A.C_ghzxxc.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408500/PHILIP_MORRIS_PERU_S.A_ddymcd.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408499/PAPELERA_REYES_S.A.C_lnn74c.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408498/MOLITALIA_S.A_oqdtx1.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408498/LAKASA_PERU_S.A_oo1eny.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408499/PERUFARMA_gqeerf.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408498/INDUSTRIAS_DEL_ESPINO_S.A_a9ocpn.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408499/NESTLE_PERU_S.A_cop7a0.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408498/baner_PERUFARMA_SA_wilq2g.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408498/CLOROX_rjjgrq.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408498/G.W.YICHANG_CIA_S.A_ge51xk.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408497/AGROINDUSTRIAS_OLEAGINOSAS_DEL_PERU_SA_kngmrh.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408497/JOHNSON_JOHNSON_DEL_PERU_S.A_ykbzek.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408497/ALICORP_pagwbn.png',
  'https://res.cloudinary.com/dgqr7wcwy/image/upload/v1737408497/COLGATE_PALMOLIVE_tdfmbd.png',

]

</script>

<template>
  <section class="w-full border-t-[1px] bg-white mt-5">
    <h1 class="text-[#FFDB00] mb-10 font-bold text-center text-[46px]">Nuestros Proveedores</h1>
    <article class="w-full img-suppliers" >
      <el-image v-for="(image, i) in suppliersImages" :key="i" :src="image"/>
    </article>
  </section>
</template>

<style>
.img-suppliers {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 32px;
}

.img-suppliers el-image {
  border-radius: 8px;
  width: 100%;
  height: auto;
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.4);
}
</style>