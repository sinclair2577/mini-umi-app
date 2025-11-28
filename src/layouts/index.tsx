import { useEffect } from 'react';
import { Outlet } from 'umi';
import NavBar from './NavBar';

export default function Layout() {
  useEffect(() => {
    console.log(window.navigator.userAgent);
  }, []);
  return (
    <NavBar>
      <Outlet />
    </NavBar>
  );
}
