<script setup lang="ts">

import profileStorage from "@/components/auth/profile.storage";

onMounted(() => {

  const user = localStorage.getItem('user');
  profileStorage.setUser( user ? JSON.parse(user) : {});

});

</script>
<template>
  <NuxtLayout>
    <NuxtPage/>
  </NuxtLayout>
</template>
