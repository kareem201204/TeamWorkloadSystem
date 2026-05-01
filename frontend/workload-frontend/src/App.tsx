import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Requests from "./pages/Requests";
import Reports from "./pages/Reports";
import MemberDetails from "./pages/MemberDetails";
import TaskDetails from "./pages/TaskDetails";
import CreateTask from "./pages/CreateTask";
import EditTask from "./pages/EditTask";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import CreateRequest from "./pages/CreateRequest";
import CreateUser from "./pages/CreateUser";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/members/:memberId"
          element={
            <ProtectedRoute>
              <Layout>
                <MemberDetails />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/tasks/:taskId"
          element={
            <ProtectedRoute>
              <Layout>
                <TaskDetails />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/tasks/create"
          element={
            <ProtectedRoute role="TeamLeader">
              <Layout>
                <CreateTask />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/tasks/edit/:taskId"
          element={
            <ProtectedRoute role="TeamLeader">
              <Layout>
                <EditTask />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/requests"
          element={
            <ProtectedRoute>
              <Layout>
                <Requests />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/requests/create/:taskId"
          element={
            <ProtectedRoute>
              <Layout>
                <CreateRequest />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <ProtectedRoute role="TeamLeader">
              <Layout>
                <Reports />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
        path="/users/create"
        element={
          <ProtectedRoute role="TeamLeader">
            <Layout>
              <CreateUser />
            </Layout>
          </ProtectedRoute>
        }
      />
      </Routes>
    </BrowserRouter>
  );
}

export default App;