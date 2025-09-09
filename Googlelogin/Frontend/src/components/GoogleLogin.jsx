import React from "react";
import { useGoogleLogin } from "@react-oauth/google";
import { googleAuth } from "../Api";
import { useNavigate } from "react-router-dom";

export default function GoogleLogin() {
  const navigate = useNavigate();
  const [error, setError] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  const handleGoogleResponse = async (authResult) => {
    try {
      setLoading(true);
      setError(null);

      console.log("🔍 Google auth result:", authResult);

      if (!authResult?.code) {
        setError("No authorization code received from Google.");
        console.error("❌ No code received from Google");
        return;
      }

      // Send the code to backend for token + user info
      const response = await googleAuth(authResult.code);

      console.log("📥 Received backend response:", response.data);

      const user = response?.data?.user;
      const token = response?.data?.token;

      if (!user || !token) {
        setError("Invalid response from server. Please try again.");
        console.error("❌ Missing user or token in response:", response);
        return;
      }

      // Store in localStorage
      console.log("✅ Saving user:", { ...user, token });
      localStorage.setItem("user-info", JSON.stringify({ ...user, token }));

      console.log("✅ Logged in as:", user);
    } catch (err) {
      console.error("❌ Login failed:", err);
      setError(`Login failed: ${err.response?.data?.error || err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const googleLogin = useGoogleLogin({
    flow: "auth-code",
    onSuccess: handleGoogleResponse,
    onError: (err) => {
      console.error("❌ Google OAuth error:", err);
      setError("Google login failed. Please try again.");
      setLoading(false);
    },
  });

  return (
    <div className="google-login-container">
      <div className="login-box">
        <h2>Welcome Back</h2>
        <h1></h1>

        <button
          onClick={() => googleLogin()}
          className="google-button"
          disabled={loading}
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
            alt="Google"
            style={{ width: "24px", marginRight: "8px" }}
          />
          {loading ? "Signing in..." : "Login with Google"}
        </button>

        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
      </div>
    </div>
  );
}
