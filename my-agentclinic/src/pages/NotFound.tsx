import { Layout } from "../components/Layout.js";

export function NotFound() {
  return (
    <Layout title="Not found · AgentClinic">
      <h1>Page not found</h1>
      <p>The requested clinic record or page is not available.</p>
      <p>
        <a href="/">Return to the home page</a>
      </p>
    </Layout>
  );
}
