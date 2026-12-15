
<script setup lang="ts">
  import {useAuth} from "@/composables/useAuth"
  const {user, logout } = useAuth() 
</script>

<template>
  <div>
    <header>
      <ul role="menubar" class="can-hover">
        <li role="menuitem" tabindex="0" aria-haspopup="true">
          User
          <ul role="menu" v-if="!user">
            <li role="menuitem">
              <a href="#menubar">
                <RouterLink class="?" to="/register">Sign up</RouterLink> <span></span>
              </a>
            </li>
            <li role="menuitem">
              <a href="#menubar" >
                <RouterLink class="?" to="/login">Log In</RouterLink> <span></span>
              </a>
            </li>
            <li role="menuitem" class="has-divider" aria-disabled>
              <a href="#menubar">
                Log out <span>Ctrl+Shift+S</span>
              </a>
            </li>
            <li role="menuitem" aria-disabled><a href="#menubar">Exit</a></li>
          </ul>
          <ul role="menu" v-else-if="user">
            <li role="menuitem" aria-disabled>
              <a href="#menubar">
                Sign up <span></span>
              </a>
            </li>
            <li role="menuitem"aria-disabled>
              <a href="#menubar" >
                Log In <span></span>
              </a>
            </li>
            <li role="menuitem" class="has-divider" >
              <a href="#menubar"type="button" @click="logout">
                Log out <span>Ctrl+Shift+S</span>
              </a>
            </li>
            <li role="menuitem" aria-disabled><a href="#menubar">Exit</a></li>
          </ul>
        </li>
        <li role="menuitem" tabindex="0" aria-haspopup="true" >
          Content
          <ul role="menu">
            <li role="menuitem"><a href="#menubar">Content list</a></li>
            <li role="menuitem"><a href="#menubar">Add Content</a></li>
            <!-- <li role="menuitem"><a href="#menubar">Cut</a></li>
            <li role="menuitem" class="has-divider"><a href="#menubar">Paste</a></li>
            <li role="menuitem"><a href="#menubar">Delete</a></li>
            <li role="menuitem"><a href="#menubar">Find...</a></li>
            <li role="menuitem"><a href="#menubar">Replace...</a></li>
            <li role="menuitem"><a href="#menubar">Go to...</a></li> -->
          </ul>
        </li>
        <li role="menuitem" tabindex="0" aria-haspopup="true" aria-disabled>
          View
          <ul role="menu">
            <li role="menuitem" tabindex="0" aria-haspopup="true">
              Zoom
              <ul role="menu">
                <li role="menuitem"><button>Zoom In</button></li>
                <li role="menuitem"><button>Zoom Out</button></li>
              </ul>
            </li>
            <li role="menuitem"><a href="#menubar">Status Bar</a></li>
          </ul>
        </li>
        <li role="menuitem" tabindex="0" aria-haspopup="true" aria-disabled>
          Help
          <ul role="menu">
            <li role="menuitem"><a href="#menubar">View Help</a></li>
            <li role="menuitem"><a href="#menubar">About</a></li>
          </ul>
        </li>
      </ul>
      <!-- <nav class="?">
        <a>RateMySomething</a>
        <div>
          <RouterLink class="?" to="/users">Users</RouterLink>
          </div>
        <div v-if="!user">
          <RouterLink class="?" to="/register">Sign up</RouterLink>
          <RouterLink class="?" to="/login">Log In</RouterLink>
        </div>
        <div v-else-if="user">
          <button type="button" @click="logout">Log out</button>
        </div>  

      </nav> -->
    </header>

    <main>
      <RouterView/>
    </main>



  </div>
</template>

<style scoped></style>
