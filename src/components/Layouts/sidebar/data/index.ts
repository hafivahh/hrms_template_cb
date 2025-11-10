import * as Icons from "../icons";


export const NAV_DATA = [
  {
    label: "MAIN MENU",
    items: [
      {
        title: "Dashboard",
        icon: Icons.HomeIcon,
        items: [
          {
            title: "eCommerce",
            url: "/",
          },
        ],
      },
       {
        title: "Employee",
        icon: Icons.User,
        items: [
           {
            title: "Data Employee",
            url: "/employee",
          },
          {
            title: "Manage Leave",
            url: "/employee/leave_employee",
          },
          {
            title: "Worker Document",
            url: "/employee/document_worker",
          },
        ],
      },
    ],
  },
   {
    label: "MANAGE MANPOWER",
    items: [
      {
        title: "Manpower",
        icon: Icons.FourCircle,
        items: [
          {
            title: "Manpower Request",
            url: "/manpower/manpower_request",
          },
        ],
      },
    ],
  },
];
