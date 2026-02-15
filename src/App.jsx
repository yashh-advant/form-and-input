import Header from './components/Header.jsx';
import LoginWithCustomHook from './components/LoginWithCustomHook.jsx';
import LoginWithRef from './components/LoginWithRef.jsx';
import Login from './components/LoginWithState.jsx';
import Signup from './components/Signup.jsx';

function App() {
  return (
    <>
      <Header />
      <main>
        <LoginWithCustomHook />
      </main>
    </>
  );
}

export default App;
