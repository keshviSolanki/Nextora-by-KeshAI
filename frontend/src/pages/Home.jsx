import { useSelector } from "react-redux";

function Home() {
  const { user, isAuthenticated, loading } = useSelector((state) => state.auth);

  if (loading) {
    return <h2>Checking authentication...</h2>;
  }

  if (!isAuthenticated) {
    return <h2>You are not logged in.</h2>;
  }

  return (
    <div>
      <h1>Welcome to Nextora!</h1>
      <h2>{user?.name}</h2>
      <p>{user?.email}</p>

      {user?.profile_picture && (
        <img src={user.profile_picture} alt="Profile" width="80" />
      )}
    </div>
  );
}

export default Home;
