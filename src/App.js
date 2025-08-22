import React from 'react';
import { Amplify } from 'aws-amplify';
import awsExports from './aws-exports';
import Dashboard from './components/Dashboard';

Amplify.configure(awsExports);

function App() {
  return (
    <div>
      <h1>Sistema IPRL</h1>
      <Dashboard />
    </div>
  );
}

export default App;
