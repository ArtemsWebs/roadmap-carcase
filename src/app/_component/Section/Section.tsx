'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS } from '../Menu/Menu.const';
import useMediaQuery from '@/app/utils/hooks/useMediaQuery';
import { cn } from '@/app/utils/lib/utils';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

type SectionProps = {
  children: ReactNode;
};

const Section = ({ children }: SectionProps) => {
  const pathname = usePathname();
  const activeItem =
    NAV_ITEMS.find((item) => item.href === pathname) ?? NAV_ITEMS[0];

  const isMobile = useMediaQuery();
  const showSubMenu = activeItem.subMenu && activeItem.subMenu.length > 0;
  return (
    <section className="flex flex-1 flex-col rounded-2xl bg-white p-8 shadow-[0px_10px_7.5px_rgba(0,0,0,0.1),0px_4px_3px_rgba(0,0,0,0.1)] dark:bg-neutral-900">
      <header className={cn('flex flex-col pb-6', isMobile ? 'pl-12' : 'pl-0')}>
        <h1 className="text-2xl font-medium leading-9 text-neutral-900 dark:text-neutral-100">
          {activeItem.label}
        </h1>
        {showSubMenu && (
          <div className="flex flex-row gap-2 items-center">
            <Tabs
              defaultValue={activeItem.subMenu?.[0]?.id}
              className="w-[400px]"
            >
              <TabsList>
                {activeItem.subMenu?.map((item) => (
                  <TabsTrigger key={item.id} value={item.id}>
                    {item.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        )}
      </header>

      <div
        id="microfrontend-root"
        className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[14px] border-2 border-dashed border-neutral-300 dark:border-neutral-700"
      >
        {children}
      </div>
    </section>
  );
};

export default Section;
