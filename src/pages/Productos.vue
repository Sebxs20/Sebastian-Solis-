<script setup>
import { ref, onMounted } from 'vue'
import api from '@/services/api'
import { useRouter } from 'vue-router'

const router = useRouter()

const productos = ref([])
const dialog = ref(false)
const editando = ref(false)

const usuario = localStorage.getItem('usuario')

const headers = [
  { title: 'ID', key: 'id' },
  { title: 'Código', key: 'codigo' },
  { title: 'Descripción', key: 'descripcion' },
  { title: 'Precio', key: 'precio' },
  { title: 'Impuesto', key: 'impuesto' },
  { title: 'Acciones', key: 'acciones', sortable: false }
]

const nuevo = ref({
  id: 0,
  codigo: '',
  descripcion: '',
  precio: '',
  impuesto: ''
})

const obtenerProductos = async () => {
  const res = await api.get('/productos')
  productos.value = res.data
}

onMounted(() => {
  obtenerProductos()
})

const nuevoProducto = () => {
  editando.value = false
  dialog.value = true
  nuevo.value = { id: 0, codigo: '', descripcion: '', precio: '', impuesto: '' }
}

const guardarProducto = async () => {
  await api.post('/productos', nuevo.value)
  dialog.value = false
  obtenerProductos()
}

const editarProducto = (p) => {
  editando.value = true
  dialog.value = true
  nuevo.value = { ...p }
}

const eliminarProducto = async (id) => {
  if (confirm('¿Eliminar producto?')) {
    await api.delete(`/productos/${id}`)
    obtenerProductos()
  }
}

const logout = () => {
  localStorage.clear()
  router.push('/')
}
</script>

<template>
  <v-app>

    <v-container class="py-6">

      <!-- CARD PRINCIPAL -->
      <v-card elevation="6" rounded="xl">

        <!-- HEADER -->
        <v-card-title class="bg-primary text-white">
          <v-icon start>mdi-package-variant</v-icon>
          Gestión de Productos

          <v-spacer></v-spacer>

          <v-btn
            color="white"
            variant="flat"
            class="text-primary font-weight-bold"
            @click="nuevoProducto"
          >
            <v-icon start>mdi-plus</v-icon>
            Nuevo
          </v-btn>
        </v-card-title>

        <!-- TABLA -->
        <v-data-table
          :headers="headers"
          :items="productos"
          class="elevation-0"
          density="comfortable"
        >

          <!-- PRECIO -->
          <template v-slot:item.precio="{ item }">
            $ {{ parseFloat(item.precio).toFixed(2) }}
          </template>

          <!-- IMPUESTO -->
          <template v-slot:item.impuesto="{ item }">
            {{ item.impuesto }} %
          </template>

          <!-- ACCIONES -->
          <template v-slot:item.acciones="{ item }">
            <div class="d-flex align-center justify-center ga-2">

              <!-- EDITAR -->
              <v-tooltip text="Editar producto">
                <template #activator="{ props }">
                  <v-btn
                    v-bind="props"
                    icon
                    size="small"
                    color="blue-darken-2"
                    variant="tonal"
                    @click="editarProducto(item)"
                  >
                    <v-icon size="18">mdi-pencil</v-icon>
                  </v-btn>
                </template>
              </v-tooltip>

              <!-- ELIMINAR -->
              <v-tooltip text="Eliminar producto">
                <template #activator="{ props }">
                  <v-btn
                    v-bind="props"
                    icon
                    size="small"
                    color="red-darken-2"
                    variant="tonal"
                    @click="eliminarProducto(item.id)"
                  >
                    <v-icon size="18">mdi-delete</v-icon>
                  </v-btn>
                </template>
              </v-tooltip>

            </div>
          </template>

        </v-data-table>
      </v-card>

    </v-container>

    <!-- MODAL -->
    <v-dialog v-model="dialog" max-width="500">
      <v-card rounded="xl">

        <v-card-title class="text-h6 bg-grey-lighten-4">
          <v-icon start color="primary">
            {{ editando ? 'mdi-pencil' : 'mdi-plus' }}
          </v-icon>
          {{ editando ? 'Editar Producto' : 'Nuevo Producto' }}
        </v-card-title>

        <v-card-text class="pt-4">

          <v-text-field
            label="Código"
            v-model="nuevo.codigo"
            variant="outlined"
            prepend-inner-icon="mdi-barcode"
          />

          <v-text-field
            label="Descripción"
            v-model="nuevo.descripcion"
            variant="outlined"
            prepend-inner-icon="mdi-text"
          />

          <v-text-field
            label="Precio"
            v-model="nuevo.precio"
            type="number"
            variant="outlined"
            prepend-inner-icon="mdi-currency-usd"
          />

          <v-text-field
            label="Impuesto"
            v-model="nuevo.impuesto"
            type="number"
            variant="outlined"
            append-inner-icon="mdi-percent"
          />

        </v-card-text>

        <v-card-actions class="pb-4 px-4">
          <v-spacer></v-spacer>

          <v-btn variant="text" @click="dialog = false">
            Cancelar
          </v-btn>

          <v-btn color="primary" @click="guardarProducto">
            <v-icon start>
              {{ editando ? 'mdi-content-save-edit' : 'mdi-content-save' }}
            </v-icon>
            {{ editando ? 'Actualizar' : 'Guardar' }}
          </v-btn>
        </v-card-actions>

      </v-card>
    </v-dialog>

  </v-app>
</template>