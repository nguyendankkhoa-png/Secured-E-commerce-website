<template>
  <div class="not-found">
    <h1>404 - Page Not Found</h1>
    <p>The page you're looking for doesn't exist.</p>
    <router-link to="/" class="btn-primary">Go Home</router-link>
  </div>
</template>

<style scoped lang="scss">
.not-found {
  text-align: center;
  padding: 3rem;

  h1 {
    font-size: 2rem;
    color: #333;
  }

  p {
    color: #666;
    margin-bottom: 1.5rem;
  }

  .btn-primary {
    display: inline-block;
    background: #667eea;
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 4px;
    text-decoration: none;
    font-weight: 500;

    &:hover {
      background: #5568d3;
    }
  }
}
</style>
