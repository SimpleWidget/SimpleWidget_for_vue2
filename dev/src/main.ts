import Vue from 'vue';
import App from './App.vue';

// The demo app uses the public entry point of the library, so that it is a
// real smoke test of the package: every component is registered and the icon
// font stylesheet is included.
import SimpleWidget from '../../packages/index';

Vue.use(SimpleWidget);

new Vue({
  render: h => h(App),
}).$mount('#dev');
