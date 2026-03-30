import { QueryClientProvider, QueryClient } from "@tanstack/react-query";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter([
  // {
  //   index: true,
  //   element: (
  //     <GuestOnlyRoute>
  //       <Login />
  //     </GuestOnlyRoute>
  //   ),
  // },
  // {
  //   path: "/login",

  //   element: (
  //     <GuestOnlyRoute>
  //       <Login />
  //     </GuestOnlyRoute>
  //   ),
  // },
  // {
  //   path: "/register",
  //   element: (
  //     <GuestOnlyRoute>
  //       <Register />
  //     </GuestOnlyRoute>
  //   ),
  // },
  // {
  //   path: "/request-password",
  //   element: (
  //     <GuestOnlyRoute>
  //       <ForgotPassword />
  //     </GuestOnlyRoute>
  //   ),
  // },
  // {
  //   path: "/reset-password",
  //   element: (
  //     <GuestOnlyRoute>
  //       <ResetPassword />
  //     </GuestOnlyRoute>
  //   ),
  // },
  // {
  //   path: "/",
  //   element: <Layout />,
  //   children: [
  //     {
  //       path: "analytics/dashboard",

  //       element: (
  //         <ProtectedRoute>
  //           <Dashboard />
  //         </ProtectedRoute>
  //       ),
  //     },
  //   ],
  // },
  // {
  //   path: "/",
  //   element: <LayoutProfile />,
  //   children: [
  //     {
  //       path: "/ProfileInfo",
  //       element: <ProfileInfo />,
  //     },
  //     {
  //       path: "/emailpassword",
  //       element: <EmailPassword />,
  //     },
  //     {
  //       path: "/notification",
  //       element: <Notifications />,
  //     },
  //     {
  //       path: "/businesses",
  //       element: <Businesses />,
  //     },
  //     {
  //       path: "/integration",
  //       element: <Integration />,
  //     },
  //   ],
  // },
  // {
  //   path: "*",
  //   element: <NotFound />,
  // },
]);

function Router() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
      },
    },
  });
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </>
  );
}

export default Router;
