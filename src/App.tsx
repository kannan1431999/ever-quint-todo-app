import { Navigate, Route, Routes } from "react-router-dom";
import BoardsPage from "./pages/boards";
import { Provider } from "react-redux";
import { store } from "./redux/store";

function App() {
  console.log("App rendered");
  return (
    <>
    <Provider store={store}>
      <Routes>
        <Route path="/" element={<Navigate to="/boards" replace />} />
        <Route path="/boards" element={<BoardsPage />} />
      </Routes>
      </Provider>
    </>
  );
}

export default App;
