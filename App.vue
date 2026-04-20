<template>
  <div>
    <Beverage :isIced="beverageStore.currentTemp === 'Cold'" />

    <ul>
      <li>
        <template v-for="temp in beverageStore.temps" :key="temp">
          <label>
            <input
              type="radio"
              name="temperature"
              :id="`r${temp}`"
              :value="temp"
              v-model="beverageStore.currentTemp"
            />
            {{ temp }}
          </label>
        </template>
      </li>
    </ul>

    <ul>
      <li>
        <template v-for="b in beverageStore.bases" :key="b.id">
          <label>
            <input
              type="radio"
              name="bases"
              :id="`r${b.id}`"
              :value="b"
              v-model="beverageStore.currentBase"
            />
            {{ b.name }}
          </label>
        </template>
      </li>
    </ul>

    <ul>
      <li>
        <template v-for="s in beverageStore.syrups" :key="s.id">
          <label>
            <input
              type="radio"
              name="syrups"
              :id="`r${s.id}`"
              :value="s"
              v-model="beverageStore.currentSyrup"
            />
            {{ s.name }}
          </label>
        </template>
      </li>
    </ul>

    <ul>
      <li>
        <template v-for="c in beverageStore.creamers" :key="c.id">
          <label>
            <input
              type="radio"
              name="creamers"
              :id="`r${c.id}`"
              :value="c"
              v-model="beverageStore.currentCreamer"
            />
            {{ c.name }}
          </label>
        </template>
      </li>
    </ul>

    <div v-if="beverageStore.user">
      <p>Signed in as: {{ beverageStore.user.email }}</p>
      <button @click="signOutUser">Sign Out</button>
    </div>

    <input
      type="text"
      placeholder="Beverage Name"
      v-model="beverageStore.currentName"
    />

    <button
      :disabled="!beverageStore.user"
      @click="handleMakeBeverage"
    >
      🍺 Make Beverage
    </button>

    <div v-if="!beverageStore.user">
      <button @click="withGoogle">Sign in with Google</button>
    </div>


    <p v-if="!beverageStore.user">
      Please sign in to save your beverage.
    </p>

    <p v-if="message">{{ message }}</p>


    <div v-for="b in beverageStore.beverages" :key="b.id">
      <label>
        <input
          type="radio"
          name="saved"
          :value="b"
          v-model="beverageStore.currentBeverage"
        />
        {{ b.name }}
      </label>
    </div>
  </div>

  <div id="beverage-container" style="margin-top: 20px"></div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import Beverage from "./components/Beverage.vue";
import { useBeverageStore } from "./stores/beverageStore";
import { auth, googleProvider } from "./firebase";

const beverageStore = useBeverageStore();
const message = ref("");

const withGoogle = async () => {
  try {
    await signInWithPopup(auth, googleProvider);
    message.value = "";
  } catch (e) {
    message.value = "Login failed";
  }
};

const signOutUser = async () => {
  await signOut(auth);
};

onMounted(() => {
  onAuthStateChanged(auth, (user) => {
    beverageStore.setUser(user);
  });
});

const handleMakeBeverage = async () => {
  const result = await beverageStore.makeBeverage();
  message.value = result;
};
</script>

<style lang="scss">
body,
html {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  background-color: #6e4228;
  background: linear-gradient(to bottom, #6e4228 0%, #956f5a 100%);
}

ul {
  list-style: none;
}
</style>