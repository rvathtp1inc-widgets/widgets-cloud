export default function DevicesPage() {
  return (
    <main>
      <h1>Devices</h1>
      <p>Registered hubs and their latest status will be listed here.</p>
      <table>
        <thead>
          <tr>
            <th>Device ID</th>
            <th>Status</th>
            <th>Site</th>
            <th>Last Heartbeat</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan={4}>No devices loaded.</td>
          </tr>
        </tbody>
      </table>
    </main>
  );
}