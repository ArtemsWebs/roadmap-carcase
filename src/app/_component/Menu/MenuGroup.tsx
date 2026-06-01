'use client';
import useMediaQuery from '@/app/utils/hooks/useMediaQuery';
import MenuMobile from './MenuMobile';
import Menu from './Menu';

const MenuGroup = () => {
  const isMobile = useMediaQuery();
  if (isMobile) {
    return <MenuMobile />;
  }
  return <Menu />;
};

export default MenuGroup;
