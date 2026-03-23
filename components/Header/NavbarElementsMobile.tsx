import { Button, Drawer } from "@heroui/react";
import { useLocale } from "next-intl";
import { svgCloseMenu } from "../svgPaths";
import MobileAccount from "./MobileAccount";
import LocaleSwitcher from "./LocaleSwitcher";
import { useState } from "react";

const NavbarElementsMobile = () => {
  const locale = useLocale();
  const isArabic = locale === "ar";
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Drawer isOpen={isOpen}>
      <Button
        onPress={() => setIsOpen(true)}
        className={`vFlex rounded-lg px-3 py-1.5 ring-primary focus:ring-2 w-fit lg:hidden bg-gray-50`}
      >
        <span className={`h-0.5 w-7.5 bg-primary`}></span>
        <span className={`h-0.5 w-7.5 bg-primary`}></span>
        <span className={`h-0.5 w-7.5 bg-primary`}></span>
      </Button>

      <Drawer.Backdrop>
        <Drawer.Content placement="left">
          <Drawer.Dialog
            onClick={() => setIsOpen(false)}
            className={`p-2 ${isArabic ? "rtl rounded-e-xl! rounded-s-none!" : "ltr"}`}
          >
            <Drawer.Header className={`hFlex justify-between pe-2`}>
              <Button
                onPress={() => setIsOpen(false)}
                className={`vFlex rounded-lg px-3 py-1.5 ring-primary focus:ring-2 w-fit lg:hidden bg-gray-50`}
              >
                {svgCloseMenu}
              </Button>

              <LocaleSwitcher />
            </Drawer.Header>

            <Drawer.Body>
              <MobileAccount />
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
  );
};

export default NavbarElementsMobile;
