import { Button } from "@/components/ui/button";

function Login() {
  const spotify = {
    client_id: "e757fd5ee9174a5e8dd18a1c17766905",
    REDIRECT_URI: "http://localhost:5173",
    AUTH_ENDPOINT: "https://accounts.spotify.com/authorize",
    RESPONSE_TYPE: "token",
  };



  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-[#191414] to-black text-white">
      <a href={`${spotify.AUTH_ENDPOINT}?client_id=${spotify.client_id}&redirect_uri=${spotify.REDIRECT_URI}&response_type=${spotify.RESPONSE_TYPE}&scope=playlist-modify-public`}>
        <Button
          size="lg"
          className="bg-[#1DB954] hover:bg-[#1ed760] text-black font-semibold rounded-full px-8 py-6 text-lg shadow-lg transition-transform transform hover:scale-105"
        >
          Войти через Spotify
        </Button>
      </a>
    </div>
  );
}

export default Login;
