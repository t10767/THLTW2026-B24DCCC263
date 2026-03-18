export default [
  {
    path: '/',
    redirect: '/th03',
  },

  {
    path: '/th03',
    name: 'Hair Salon',
    icon: 'smile',
    routes: [
      {
        path: '/th03',
        redirect: '/th03/employees',
      },

      {
        path: '/th03/employees',
        name: 'Employees',
        component: '@/pages/TH03/HairSalon/Employees/index',
      },
      {
        path: '/th03/services',
        name: 'Services',
        component: '@/pages/TH03/HairSalon/Services/index',
      },
      {
        path: '/th03/appointments',
        name: 'Appointments',
        component: '@/pages/TH03/HairSalon/Appointments/index',
      },
      {
        path: '/th03/reviews',
        name: 'Reviews',
        component: '@/pages/TH03/HairSalon/Reviews/index',
      },
      {
        path: '/th03/reports',
        name: 'Reports',
        component: '@/pages/TH03/HairSalon/Reports/index',
      },
    ],
  },

  
];