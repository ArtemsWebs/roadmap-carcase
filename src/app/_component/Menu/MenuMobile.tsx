'use client';

import { Button } from '@/components/ui/button';
import { Drawer, DrawerContent, DrawerTitle } from '@/components/ui/drawer';
import { Menu as MenuIcon } from 'lucide-react';
import { useState } from 'react';
import Menu from './Menu';

const MenuMobile = () => {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className={'absolute left-[62px] top-[48px]'}>
      <Button
        variant="outline"
        size="icon"
        onClick={() => setCollapsed(!collapsed)}
      >
        <MenuIcon />
      </Button>
      <Drawer open={collapsed} onOpenChange={setCollapsed}>
        <DrawerTitle></DrawerTitle>
        <DrawerContent className="w-full">
          <Menu />
        </DrawerContent>
      </Drawer>
    </div>
  );
};

export default MenuMobile;
