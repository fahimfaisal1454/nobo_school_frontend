import { createBrowserRouter } from "react-router-dom";
import Main from "../Layout/Main";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Home from "../Pages/Home/Home";
import Login from "../Pages/Authentication/Login";
import Register from "../Pages/Authentication/Register";
import Dashboard from "../Layout/Dashboard";
import CollegeInfo from "../Pages/DashboardPages/Master/CollegeInfo";
import GalleryUpload from "../Pages/DashboardPages/Master/GalleryUpload";
import GalleryList from "../Pages/DashboardPages/Master/GalleryList";
import AddClass from "../Pages/DashboardPages/Master/AddClass";
import PrincipalForms from "../Pages/DashboardPages/Master/PrincipalForms";
import AddSubject from "../Pages/DashboardPages/Master/AddSubject";
import AddNotice from "../Pages/DashboardPages/Notice/Notice";
import StaffInfo from "../Pages/DashboardPages/Default/StaffInfo";
import TeacherInfo from "../Pages/DashboardPages/Default/TeacherInfo";
import StudentInfo from "../Pages/DashboardPages/Default/StudentInfo";
import ClassRoutine from "../Pages/DashboardPages/academics/ClassRoutine";
import CommitteeSection from "../Components/CommitteeSection/CommitteeSection";
import CommitteeMembers from "../Pages/DashboardPages/Master/CommitteeMember";
import Staff from "../Pages/Staff/Staff";
import About from "../Pages/About/About";
import ProtectedRoute from "../Providers/ProtectedRoute";
import Notice from "../Components/Notices/Notices";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/register",
        element: <Register />,
      },

      {
        path: "/committee-members",
        element: <CommitteeSection />,
      },
      {
        path: "/staff",
        element: <Staff />,
      },
      {
        path: "/notices",
        element: <Notice />,
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Dashboard></Dashboard>
      </ProtectedRoute>
    ),
    children: [
      {
        path: "college-info",
        element: <CollegeInfo></CollegeInfo>,
      },
      {
        path: "add-notices",
        element: <AddNotice></AddNotice>,
      },
      {
        path: "gallery-upload",
        element: <GalleryUpload></GalleryUpload>,
      },
      {
        path: "principal-info",
        element: <PrincipalForms></PrincipalForms>,
      },
      {
        path: "student-info-form",
        element: <StudentInfo></StudentInfo>,
      },
      {
        path: "teacher-info-form",
        element: <TeacherInfo></TeacherInfo>,
      },
      {
        path: "staff-info-form",
        element: <StaffInfo></StaffInfo>,
      },

      {
        path: "class-routine",
        element: <ClassRoutine></ClassRoutine>,
      },

      {
        path: "add-class",
        element: <AddClass></AddClass>,
      },

      {
        path: "add-subject",
        element: <AddSubject></AddSubject>,
      },

      {
        path: "add-committee",
        element: <CommitteeMembers></CommitteeMembers>,
      },
      {
        path: "gallery-list",
        element: <GalleryList />,
      },
    ],
  },
]);
