import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { GoogleOAuthProvider } from '@react-oauth/google';

ReactDOM.createRoot(document.getElementById('root')).render(
  <GoogleOAuthProvider clientId="694178231896-es0kd6sqbqn7l2afpcc0n70dem1chiom.apps.googleusercontent.com">
    <App />
  </GoogleOAuthProvider>
);
