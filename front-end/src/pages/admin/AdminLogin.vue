<!-- src/pages/admin/AdminLogin.vue -->
<template>
    <div class="
      min-h-screen bg-white text-black
      flex items-center justify-center
      px-4
    ">
        <div class="
        w-full max-w-sm
        border border-gray-200 rounded-lg
        p-6 md:p-8
      ">
            <h1 class="
          text-lg md:text-xl
          font-semibold
          mb-6
          text-center
        ">
                Admin Login
            </h1>

            <form class="space-y-4 md:space-y-5" @submit.prevent="handleLogin" novalidate>
                <!-- Email -->
                <div class="space-y-1">
                    <label for="email" class="block text-sm font-medium">
                        Email
                    </label>
                    <input id="email" v-model="email" type="email" required class="
              w-full
              border border-gray-300 rounded-md
              px-3 py-2
              focus:outline-none focus:ring-1 focus:ring-black
            " />
                </div>

                <!-- Password -->
                <div class="space-y-1">
                    <label for="password" class="block text-sm font-medium">
                        Password
                    </label>
                    <input id="password" v-model="password" type="password" required class="
              w-full
              border border-gray-300 rounded-md
              px-3 py-2
              focus:outline-none focus:ring-1 focus:ring-black
            " />
                </div>

                <!-- Error Message -->
                <p v-if="errorMessage"
                    class="text-sm text-red-600 border border-red-200 bg-red-50 px-3 py-2 rounded-md">
                    {{ errorMessage }}
                </p>

                <!-- Submit -->
                <button type="submit" :disabled="loading" class="
            w-full
            border border-black
            py-2
            font-semibold
            rounded-md
            transition
            hover:bg-gray-100
            active:scale-[0.99]
            disabled:opacity-60 disabled:cursor-not-allowed
          ">
                    <span v-if="!loading">Login</span>
                    <span v-else>Logging in...</span>
                </button>
            </form>
        </div>
    </div>
</template>

<script setup lang="ts">
import axios from "axios";
import { ref } from "vue";
import { useRouter } from "vue-router";

const email = ref<string>("");
const password = ref<string>("");
const errorMessage = ref<string>("");
const loading = ref<boolean>(false);

const router = useRouter();

async function handleLogin() {
    errorMessage.value = "";

    if (!email.value || !password.value) {
        errorMessage.value = "Email and password are required";
        return;
    }

    loading.value = true;

    try {
        const response = await axios.post(
            "http://localhost:3000/auth/login",
            {
                email: email.value,
                password: password.value,
            }
        );

        if (response.status !== 200) {
            errorMessage.value = "Invalid credentials";
            return;
        }

        const token =
            response.headers["authorization"] ||
            response.data?.token ||
            null;

        if (!token) {
            errorMessage.value = "Authentication token not provided";
            return;
        }

        localStorage.setItem("token", token);

        router.push("/admin");
    } catch (error: any) {
        if (error.response?.data?.message) {
            errorMessage.value = error.response.data.message;
        } else if (error.response?.data) {
            errorMessage.value =
                typeof error.response.data === "string"
                    ? error.response.data
                    : "Login failed";
        } else {
            errorMessage.value = "Network Error";
        }
    } finally {
        loading.value = false;
    }
}
</script>
