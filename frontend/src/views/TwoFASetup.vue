<template>
  <div class="two-fa-setup">
    <h2>Setup Two-Factor Authentication</h2>
    <p>Secure your account with two-factor authentication</p>

    <div class="setup-options">
      <div class="option">
        <h3>📧 Email Authentication</h3>
        <p>Receive a code via email to verify your identity</p>
        <button class="btn-primary" @click="setupEmail">Setup Email 2FA</button>
      </div>

      <div class="option">
        <h3>🔐 Authenticator App</h3>
        <p>Use Google Authenticator or similar apps</p>
        <button class="btn-primary" @click="setupAuthenticator">Setup Authenticator</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const setupEmail = () => {
  alert('Email 2FA setup - will be implemented')
}

const setupAuthenticator = () => {
  alert('Authenticator app setup - will be implemented')
}
</script>

<style scoped lang="scss">
.two-fa-setup {
  max-width: 800px;
  margin: 0 auto;

  h2 {
    margin-bottom: 0.5rem;
  }

  > p {
    color: #666;
    margin-bottom: 2rem;
  }
}

.setup-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.option {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-align: center;

  h3 {
    margin-top: 0;
    color: #333;
  }

  p {
    color: #666;
    margin-bottom: 1.5rem;
  }

  .btn-primary {
    background: #667eea;
    color: white;
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-weight: 500;

    &:hover {
      background: #5568d3;
    }
  }
}

@media (max-width: 768px) {
  .setup-options {
    grid-template-columns: 1fr;
  }
}
</style>
