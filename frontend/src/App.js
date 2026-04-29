import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import PrivateRoute from "./components/PrivateRoute";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Subjects from "./pages/Subjects";
import Results from "./pages/Results";
import AddResult from "./pages/AddResult";
import Auth from "./pages/Auth";

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />

        <Route
          path="/students"
          element={
            <Layout>
              <Students />
            </Layout>
          }
        />

        <Route
          path="/subjects"
          element={
            <Layout>
              <Subjects />
            </Layout>
          }
        />

        <Route
          path="/results"
          element={
            <Layout>
              <Results />
            </Layout>
          }
        />

        <Route
          path="/add-result"
          element={
            <Layout>
              <AddResult />
            </Layout>
          }
        />

        <Route
          path="/"
          element={
            <PrivateRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route path="/auth" element={<Auth />} />
      </Routes>
    </Router>
  );
}

export default App;
