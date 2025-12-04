async function getStudentsData()
{
  const response = await fetch("https://snowtooth-api-rest.fly.dev");
  return response.json();
}

export default async function Page() {
  const data = await getStudentsData();
  return (
    <main>
      <h1>Lift Status Info</h1>
      <table>
        <thead>
          <tr>
            <th>Lift Name</th>
            <th>Current Status</th>
            <th>Elevation Gain</th>
          </tr>
        </thead>
        <tbody>
          {data.map((lift) => (
            <tr key={lift.id}>
              <td>{lift.name}</td>
              <td>{lift.status}</td>
              <td>{lift.elevationGain}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
