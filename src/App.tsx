import "./App.css"
function App() {
  const AUTH_ENDPOINT = "https://accounts.spotify.com/authorize"
  const client_id = "f2e286ece2574ad6b334b55d03764483"
  const REDIRECT_URI = "https://weprospoty.netlify.app/"
  const RESPONSE_TYPE = "token"

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-100 via-white to-indigo-50">
      <a
        href={`${AUTH_ENDPOINT}?client_id=${client_id}&redirect_uri=${REDIRECT_URI}&response_type=${RESPONSE_TYPE}&scope=playlist-modify-public`}
      >
        <button className="px-8 py-3 text-white text-lg font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 transition-all shadow-md hover:shadow-xl">
          Log in
        </button>
      </a>
    </div>
  )
}

export default App
