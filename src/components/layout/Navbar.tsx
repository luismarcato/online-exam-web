import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { useAuth } from "@/contexts/AuthContext";
import { FileQuestion } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useAuth();

  const links: Record<string, { title: string; href: string }[]> = {
    STUDENT: [
      {
        title: "Provas pendentes",
        href: "/provas",
      },
      {
        title: "Meus envios",
        href: "/envios",
      },
    ],
    TEACHER: [
      {
        title: "Criar avaliação",
        href: "/provas/criar",
      },
    ],
  };

  return (
    <div className="flex justify-between items-center px-6 py-3 bg-black">
      <NavLink to={"/"} className="text-blue-600 font-extrabold text-xl">
        <div className="flex items-center">
          <FileQuestion className="mr-2 size-6" />
          OnlineExam
        </div>
      </NavLink>
      <NavigationMenu viewport={false}>
        <NavigationMenuList className="flex items-center justify-center w-full">
          {user?.role &&
            links[user.role].map((link, index) => (
              <NavigationMenuItem key={index}>
                <NavigationMenuLink
                  asChild
                  className="text-md text-white font-semibold"
                >
                  <NavLink to={link.href}>{link.title}</NavLink>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
        </NavigationMenuList>
      </NavigationMenu>
      <Button variant={"destructive"} onClick={() => logout()}>
        Desconectar-se
      </Button>
    </div>
  );
}

