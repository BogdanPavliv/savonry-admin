import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./redux/store";
import Layout from "./components/layouts/Layout";
import AppWrapper from "./components/AppWrapper";


function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Layout>
          <AppWrapper />
        </Layout>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
