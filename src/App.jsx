import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router";
import HomeIndex from "./pages/home/HomeIndex";
import ContactIndex from "./pages/contact/ContactIndex";
import ShopIndex from "./pages/shop/ShopIndex";
import RootLayouts from "./components/layouts/RootLayouts";
import CustomError from "./components/common/CustomError";
import LoginIndex from "./pages/login/LoginIndex";
import MyAccountIndex from "./pages/my-account/MyAccountIndex";
import MyAccountLayouts from "./components/layouts/MyAccountLayouts";
import DashboardIndex from "./pages/dashboard/DashboardIndex";

const router = createBrowserRouter(
  createRoutesFromElements(
  <Route element={<RootLayouts/>}>
    <Route index element={<HomeIndex/>} />
    <Route path="/contact" element={<ContactIndex/>} />
    <Route path="/shop" element={<ShopIndex/>} />
    <Route path="/login" element={<LoginIndex/>} />
    <Route path="*" element={<CustomError/>} />
    <Route element={<MyAccountLayouts/>} >
      <Route path="/dashboard" element={<DashboardIndex/>} />
      <Route path="/others" element={"aita others"} />
      <Route path="/downloads" element={"aita downloads"} />
      <Route path="/address" element={"aita address"} />
      <Route path="/account-details" element={"aita account details"} />
    </Route>
  </Route>
)
);

function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App
