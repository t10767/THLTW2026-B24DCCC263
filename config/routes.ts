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
  {
    path: '/th05',
    name: 'Quản lý CLB',
    icon: 'team',
    component: '@/pages/TH05/ClubManagement/index',
  },
  {
    path: '/th06',
    name: 'Lập kế hoạch du lịch',
    icon: 'environment',
    routes: [
      {
        path: '/th06',
        redirect: '/th06/explore',
      },
      {
        path: '/th06/explore',
        name: 'Khám phá điểm đến',
        component: '@/pages/TH06/Explore/index',
      },
      {
        path: '/th06/plan',
        name: 'Tạo lịch trình',
        component: '@/pages/TH06/Plan/index',
      },
      {
        path: '/th06/budget',
        name: 'Quản lý ngân sách',
        component: '@/pages/TH06/Budget/index',
      },
      {
        path: '/th06/admin',
        name: 'Quản trị',
        component: '@/pages/TH06/Admin/index',
      },
    ],
  },
  {
    path: '/diploma-management',
    name: 'Quản lý văn bằng',
    icon: 'fileText',
    routes: [
      {
        path: '/diploma-management',
        redirect: '/diploma-management/index',
      },
      {
        path: '/diploma-management/index',
        name: 'Tổng quan',
        component: '@/pages/DiplomaManagement/index',
      },
      {
        path: '/diploma-management/diploma-book',
        name: 'Sổ văn bằng',
        component: '@/pages/DiplomaManagement/DiplomaBookManagement',
      },
      {
        path: '/diploma-management/graduation-decision',
        name: 'Quyết định tốt nghiệp',
        component: '@/pages/DiplomaManagement/GraduationDecisionManagement',
      },
      {
        path: '/diploma-management/diploma-field',
        name: 'Cấu hình biểu mẫu',
        component: '@/pages/DiplomaManagement/DiplomaFieldManagement',
      },
      {
        path: '/diploma-management/diploma-info',
        name: 'Thông tin văn bằng',
        component: '@/pages/DiplomaManagement/DiplomaInfoManagement',
      },
      {
        path: '/diploma-management/search',
        name: 'Tra cứu văn bằng',
        component: '@/pages/DiplomaManagement/DiplomaSearch',
      },
      {
        path: '/diploma-management/statistics',
        name: 'Thống kê tra cứu',
        component: '@/pages/DiplomaManagement/SearchStatistics',
      },
    ],
  },
  {
    path: '/orders',
    name: 'Quản lý đơn hàng',
    icon: 'shopping-cart',
    component: '@/pages/Orders/index',
  },
  {
    path: '/blog',
    name: 'Blog cá nhân',
    icon: 'book',
    routes: [
      {
        path: '/blog',
        redirect: '/blog/index',
      },
      {
        path: '/blog/index',
        name: 'Trang chủ',
        component: '@/pages/Blog/index',
      },
      {
        path: '/blog/about',
        name: 'Giới thiệu',
        component: '@/pages/Blog/About',
      },
      {
        path: '/blog/manage-posts',
        name: 'Quản lý bài viết',
        component: '@/pages/Blog/ManagePosts',
      },
      {
        path: '/blog/manage-tags',
        name: 'Quản lý thẻ',
        component: '@/pages/Blog/ManageTags',
      },
      {
        path: '/blog/:id',
        name: 'Chi tiết bài viết',
        component: '@/pages/Blog/[id]',
        hideInMenu: true,
      },
    ],
  },
  {
    path: '/th08',
    name: 'Theo dõi sức khỏe',
    icon: 'heart',
    routes: [
      {
        path: '/th08',
        redirect: '/th08/dashboard',
      },
      {
        path: '/th08/dashboard',
        name: 'Tổng quan',
        component: '@/pages/TH08/Dashboard/index',
      },
      {
        path: '/th08/workout-log',
        name: 'Nhật ký tập luyện',
        component: '@/pages/TH08/WorkoutLog/index',
      },
      {
        path: '/th08/health-metrics',
        name: 'Chỉ số sức khỏe',
        component: '@/pages/TH08/HealthMetrics/index',
      },
      {
        path: '/th08/goal-management',
        name: 'Quản lý mục tiêu',
        component: '@/pages/TH08/GoalManagement/index',
      },
      {
        path: '/th08/exercise-library',
        name: 'Thư viện bài tập',
        component: '@/pages/TH08/ExerciseLibrary/index',
      },
    ],
  },
  {
    path: '/th09',
    name: 'Quản lý công việc Kanban',
    icon: 'project',
    component: '@/pages/TH09/index',
  },
];
