import { defineStore } from "pinia";

import { collection, getDocs, setDoc, doc } from "firebase/firestore";
import { db } from "../firebase";

import type {
  BaseBeverageType,
  CreamerType,
  SyrupType,
  BeverageType
} from "../types/beverage";

import tempretures from "../data/tempretures.json";

export const useBeverageStore = defineStore("BeverageStore", {
  state: () => ({
    temps: tempretures,
    currentTemp: tempretures[0],
    bases: [] as BaseBeverageType[],
    currentBase: null as BaseBeverageType | null,
    syrups: [] as SyrupType[],
    currentSyrup: null as SyrupType | null,
    creamers: [] as CreamerType[],
    currentCreamer: null as CreamerType | null,
    beverages: [] as BeverageType[],
    currentBeverage: null as BeverageType | null,
    currentName: "",
    user: null as any,
  }),

  actions: {
    async init() {
      const baseSnap = await getDocs(collection(db, "bases"));
      this.bases = baseSnap.docs.map((doc) => doc.data() as BaseBeverageType);

      const syrupSnap = await getDocs(collection(db, "syrups"));
      this.syrups = syrupSnap.docs.map((doc) => doc.data() as SyrupType);

      const creamerSnap = await getDocs(collection(db, "creamers"));
      this.creamers = creamerSnap.docs.map((doc) => doc.data() as CreamerType);

      if (this.bases.length > 0) {
        this.currentBase = this.bases[0];
      }

      if (this.syrups.length > 0) {
        this.currentSyrup = this.syrups[0];
      }

      if (this.creamers.length > 0) {
        this.currentCreamer = this.creamers[0];
      }
    },

    setUser(user: any) {
      this.user = user;

      if (!user) {
        this.beverages = [];
        this.currentBeverage = null;
      }
    },

    async makeBeverage() {
      if (!this.user) {
        return "No user logged in, please sign in first.";
      }

      if (
        !this.currentName ||
        !this.currentBase ||
        !this.currentSyrup ||
        !this.currentCreamer
      ) {
        return "Please complete all beverage options and the name before making a beverage.";
      }

      const newBeverage: BeverageType = {
        id: Date.now().toString(),
        name: this.currentName,
        temp: this.currentTemp,
        base: this.currentBase,
        syrup: this.currentSyrup,
        creamer: this.currentCreamer,
        uid: this.user.uid,
        userEmail: this.user.email,
      };

      await setDoc(doc(db, "beverages", newBeverage.id), newBeverage);

      this.beverages.push(newBeverage);
      this.currentBeverage = newBeverage;
      
    },

    showBeverage() {},
  },
});