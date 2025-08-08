import React, { useContext } from "react";
import { AuthContext } from "./Contexts/AuthContext";
import { LoginPage } from "./pages/index";
import Main from "./Components/Main";

function App() {
  const { isAuth } = useContext(AuthContext);

  return <>{isAuth ? <Main /> : <LoginPage />}</>;
}

export default App;
