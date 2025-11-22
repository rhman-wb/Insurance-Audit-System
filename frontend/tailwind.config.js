/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Axure 设计系统颜色
        'axure': {
          'primary': 'rgba(0, 121, 254, 1)',
          'blue': 'rgba(88, 163, 247, 1)',
          'yellow': 'rgba(254, 192, 61, 1)',
          'light-blue': 'rgba(82, 193, 245, 1)',
          'red': 'rgba(251, 98, 96, 1)',
          'bg-page': 'rgba(245, 245, 245, 1)',
          'bg-card': 'rgba(255, 255, 255, 1)',
          'bg-header': 'rgba(0, 21, 41, 1)',
          'text-primary': '#333333',
          'text-secondary': '#999999',
          'text-disabled': '#CCCCCC',
          'border': 'rgba(233, 233, 233, 1)',
          'border-light': 'rgba(228, 228, 228, 1)',
        }
      },
      fontFamily: {
        'axure': ['微软雅黑', 'Microsoft YaHei', 'sans-serif'],
        'axure-bold': ['微软雅黑 Bold', '微软雅黑 Regular', '微软雅黑'],
      },
      fontSize: {
        'xs': '12px',
        'sm': '14px',
        'base': '16px',
        'lg': '18px',
        'xl': '20px',
        '2xl': '28px',
        '3xl': '32px',
      },
      spacing: {
        '15': '15px',
        '42': '42px',
      },
      borderRadius: {
        'axure': '3px',
        'axure-card': '10px',
      },
      boxShadow: {
        'axure-sm': '0px 2px 6px rgba(0, 0, 0, 0.05)',
        'axure-md': '0px 0px 10px rgba(0, 0, 0, 0.35)',
        'axure-lg': '0px 4px 12px rgba(0, 0, 0, 0.15)',
      },
      height: {
        'button': '35px',
        'button-lg': '50px',
        'input': '50px',
        'header': '64px',
        'table-row': '50px',
        'table-header': '45px',
      },
      width: {
        'card': '363px',
        'container': '1601px',
      },
      maxWidth: {
        'content': '1706px',
      }
    },
  },
  plugins: [],
}
