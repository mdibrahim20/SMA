<template>
  <v-app>
    <v-main>
      <v-container>
        <v-row justify="center">
          <v-col cols="12" md="8">
            <v-card class="pa-6">
              <v-card-title class="text-h4 mb-4">
                SMA v3 Authentication
              </v-card-title>
              
              <div v-if="!authStore.isAuthenticated">
                <v-card-text>
                  <p class="mb-4">Please login to continue</p>
                </v-card-text>
                <v-card-actions>
                  <v-btn 
                    color="primary" 
                    size="large"
                    @click="handleLogin"
                    prepend-icon="mdi-google"
                  >
                    Login with Google
                  </v-btn>
                </v-card-actions>
              </div>
              
              <div v-else>
                <v-card-text>
                  <v-alert type="success" class="mb-4">
                    Login successful!
                  </v-alert>
                  
                  <h3 class="mb-3">Access Token:</h3>
                  <v-code class="d-block pa-3">
                    {{ authStore.accessToken }}
                  </v-code>
                  
                  <h3 class="mb-3 mt-4">Email Address:</h3>
                  <v-code class="d-block pa-3">
                    {{ authStore.email }}
                  </v-code>
                </v-card-text>
                
                <v-card-actions>
                  <v-btn color="error" @click="handleLogout">
                    Logout
                  </v-btn>
                </v-card-actions>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
const authStore = useAuthStore()
const { login, logout, processAuthCallback } = useAuth()
const route = useRoute()

onMounted(async () => {
  const authDataString = route.query.auth_data as string
  if (authDataString) {
    try {
      await processAuthCallback(authDataString)
    } catch (error) {
      console.error('Failed to process authentication callback:', error)
    }
  }
})

const handleLogin = () => {
  login()
}

const handleLogout = () => {
  logout()
}
</script>
