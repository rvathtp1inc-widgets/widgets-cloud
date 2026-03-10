export default function LoginPage() {
  return (
    <main>
      <h1>Login</h1>
      <p>Sign in to manage your translator hub fleet.</p>
      <form>
        <label htmlFor="email">Email</label>
        <br />
        <input id="email" type="email" name="email" placeholder="you@example.com" />
        <br />
        <label htmlFor="password">Password</label>
        <br />
        <input id="password" type="password" name="password" placeholder="••••••••" />
        <br />
        <button type="submit">Sign in</button>
      </form>
    </main>
  );
}