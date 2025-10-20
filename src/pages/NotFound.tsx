import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center px-4">
      <AlertTriangle className="w-24 h-24 text-red-500 mb-6" />
      <h1 className="text-4xl font-bold mb-2">404</h1>
      <h2 className="text-2xl font-semibold mb-4">Página não encontrada</h2>
      <p className="text-gray-600 mb-6">
        Desculpe, não conseguimos encontrar a página que você está procurando.
      </p>
      <Link to="/">
        <Button size="lg">Voltar para o início</Button>
      </Link>
    </div>
  );
}

