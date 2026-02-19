import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

const GET_LOCATIONS = gql`
  query GetTodos {
    getTodos {
      title
      completed
      user{
        name
      }
    }
  }
`;

function DisplayLocations() {
  const { loading, error, data } = useQuery(GET_LOCATIONS);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error : {error.message}</p>;

  return <div className="App">{JSON.stringify(data)}</div>
}
export default function App() {
  return (
    <div>
      <h2>My first Apollo app 🚀</h2>
      <br />
      <DisplayLocations />
    </div>
  );
}