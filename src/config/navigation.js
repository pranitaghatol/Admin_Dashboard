import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  ShoppingCart,
  UserCircle,
  Settings,
  ListTodo,
} from "lucide-react";

export const navigation = [
  {
    title: "MAIN MENU",
    items: [
      {
        label: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        label: "Users",
        path: "/users",
        icon: Users,
      },
      {
        label: "Products",
        path: "/products",
        icon: ShoppingBag,
      },
      {
        label: "Orders",
        path: "/orders",
        icon: ShoppingCart,
      },
      {
        label: "To-Do List",
        path: "/todo",
        icon: ListTodo,
      },
      {
        label: "Settings",
        path: "/settings",
        icon: Settings,
      },
    ],
  },
  {
    title: "ACCOUNT",
    items: [
      {
        label: "Profile",
        path: "/profile",
        icon: UserCircle,
      },
    ],
  },
];

export const pageTitles = {
  "/dashboard": "Dashboard",
  "/users": "Users",
  "/products": "Products",
  "/orders": "Orders",
  "/todo": "To-Do List",
  "/settings": "Settings",
  "/profile": "Profile",
};

// import {
//   LayoutDashboard,
//   Users,
//   ShoppingBag,
//   ShoppingCart,
//   UserCircle,
//   Settings,
//   ListTodo,
// } from "lucide-react";

// export const navigation = [
//   {
//     title: "MAIN MENU",
//     items: [
//       {
//         label: "Dashboard",
//         path: "/dashboard",
//         icon: LayoutDashboard,
//       },
//       {
//         label: "Users",
//         path: "/users",
//         icon: Users,
//       },
//       {
//         label: "Products",
//         path: "/products",
//         icon: ShoppingBag,
//       },
//       {
//         label: "Orders",
//         path: "/orders",
//         icon: ShoppingCart,
//       },
//       {
//         label: "To-Do List",
//         path: "/todo",
//         icon: ListTodo,
//       },
//       {
//         label: "Settings",
//         path: "/settings",
//         icon: Settings,
//       },
//     ],
//   },
//   {
//     title: "ACCOUNT",
//     items: [
//       {
//         label: "Profile",
//         path: "/profile",
//         icon: UserCircle,
//       },
//     ],
//   },
// ];

// export const pageTitles = {
//   "/dashboard": "Dashboard",
//   "/users": "Users",
//   "/products": "Products",
//   "/orders": "Orders",
//   "/todo": "To-Do List",
//   "/settings": "Settings",
//   "/profile": "Profile",
// };
