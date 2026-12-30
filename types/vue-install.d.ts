import Vue from 'vue';

/**
 * Every component of the library exposes an `install` function so that it can
 * be registered with `Vue.use()`. The function is added to the component
 * constructor at runtime, this declaration teaches TypeScript about it.
 */
declare module 'vue/types/vue' {
  interface VueConstructor<V extends Vue = Vue> {
    install?: (app: VueConstructor) => void;
  }
}

export {};
