import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
// If using Vuetify 3.3+, VDataTable and VDataTableServer are in 'vuetify/components'
import { VDataTable, VDataTableServer } from 'vuetify/components'

export default defineNuxtPlugin((nuxtApp) => {
  const vuetify = createVuetify({
    components: { ...components, VDataTable, VDataTableServer },
    directives,
  })
  nuxtApp.vueApp.use(vuetify)
})
