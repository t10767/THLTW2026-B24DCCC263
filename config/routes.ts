import component from "@/locales/en-US/component";

export default [
  {
    path: '/user',
    layout: false,
    routes: [
      {
        path: '/user/login',
        layout: false,
        name: 'login',
        component: './user/Login',
      },
      {
        path: '/user',
        redirect: '/user/login',
      },
    ],
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: './Dashboard',
    icon: 'HomeOutlined',
  },
  {
    path: '/products',
    name: 'Quản lý Sản phẩm',
    component: './Products',
    icon: 'AppstoreOutlined',
  },
  {
    path: '/orders',
    name: 'Quản lý Đơn hàng',
    component: './Orders',
    icon: 'ShoppingCartOutlined',
  },
    {
  path: '/th01/bai1',
  name: 'TH01 - Bài 1',
  component: '@/pages/TH01/Bai1',
},
{
  path: '/th01/bai2',
  name: 'TH01 - Bài 2',
  component: '@/pages/TH01/Bai2',
},
{
  path: '/th02/bai1',
  name: 'TH02 - Bài 1',
  component: '@/pages/TH02/Bai1',
},
{
  path: '/th02/bai2',
  name: 'TH02 - Bài 2',
  component: '@/pages/TH02/Bai2',
},

  {
    path: '/',
    redirect: '/dashboard',
  },
  {
    component: './exception/404',
  },

];
