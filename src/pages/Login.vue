<template>
  <v-app>
    <v-container class="fill-height d-flex align-center justify-center">
      <v-card width="400" class="pa-4">
        <v-card-title class="text-h5 text-center">
          Piuttec Login
        </v-card-title>

        <v-alert
          type="error"
          v-if="errorMessage"
          variant="tonal"
          class="mb-4"
        >
          {{ errorMessage }}
        </v-alert>

        <v-form>
          <v-text-field
            label="Correo electrónico"
            v-model="username"
            prepend-inner-icon="mdi-email"
            variant="outlined"
            class="mb-3"
          />

          <v-text-field
            label="Contraseña"
            v-model="password"
            prepend-inner-icon="mdi-lock"
            type="password"
            variant="outlined"
            class="mb-4"
          />

          <v-btn
            color="primary"
            @click="login"
            :loading="loading"
            block
            size="large"
          >
            Iniciar sesión
          </v-btn>
        </v-form>
      </v-card>
    </v-container>
  </v-app>
</template>

<script setup>
import axios from '@/config/axios';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const username = ref('')
const password = ref('')
const loading = ref(false)
const router = useRouter()
const errorMessage = ref('')

const login = async () => {
    try {
        loading.value = true
        errorMessage.value = ""
        if(!username.value || !password.value)
        {
            errorMessage.value = "Ingresar todos los datos"
            loading.value = false
            return
        }

        const response = await axios.post('/login',{
            email: username.value,
            password: password.value
        })

        console.log(response)

        if(response.data.acceso == "Ok")
        {
            localStorage.setItem("token",response.data.token)
            await router.push("/productos")
        }
        else
        {
            errorMessage.value = response.data.error
        }

    } catch (error) {
        console.log(error)
        errorMessage.value = "Ocurrio un error en el servidor"
    }
    loading.value = false
}
</script>

<style scoped>
.fill-height {
  min-height: 100vh;
}
</style>
