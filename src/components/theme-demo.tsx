"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { hexColors } from "@/lib/theme";

export function ThemeDemo() {
  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">
          Tema Moderno - Botões
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Demonstração do tema personalizado aplicado aos botões do shadcn/ui
        </p>
      </div>

      {/* Paleta de Cores */}
      <Card>
        <CardHeader>
          <CardTitle>Paleta de Cores do Tema</CardTitle>
          <CardDescription>
            Cores principais utilizadas no tema moderno
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="space-y-2">
              <div
                className="w-full h-16 rounded-lg border"
                style={{ backgroundColor: hexColors.purple }}
              />
              <p className="text-sm font-medium">Roxo</p>
              <p className="text-xs text-muted-foreground">Primary</p>
            </div>
            <div className="space-y-2">
              <div
                className="w-full h-16 rounded-lg border"
                style={{ backgroundColor: hexColors.cyan }}
              />
              <p className="text-sm font-medium">Ciano</p>
              <p className="text-xs text-muted-foreground">Accent</p>
            </div>
            <div className="space-y-2">
              <div
                className="w-full h-16 rounded-lg border"
                style={{ backgroundColor: hexColors.pink }}
              />
              <p className="text-sm font-medium">Rosa</p>
              <p className="text-xs text-muted-foreground">Chart</p>
            </div>
            <div className="space-y-2">
              <div
                className="w-full h-16 rounded-lg border"
                style={{ backgroundColor: hexColors.green }}
              />
              <p className="text-sm font-medium">Verde</p>
              <p className="text-xs text-muted-foreground">Success</p>
            </div>
            <div className="space-y-2">
              <div
                className="w-full h-16 rounded-lg border"
                style={{ backgroundColor: hexColors.yellow }}
              />
              <p className="text-sm font-medium">Amarelo</p>
              <p className="text-xs text-muted-foreground">Warning</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Botões - Variações */}
      <Card>
        <CardHeader>
          <CardTitle>Variações de Botões</CardTitle>
          <CardDescription>
            Diferentes estilos de botões com o tema aplicado
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Estilos</h3>
            <div className="flex flex-wrap gap-4">
              <Button>Padrão</Button>
              <Button variant="secondary">Secundário</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destrutivo</Button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Tamanhos</h3>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="sm">Pequeno</Button>
              <Button size="default">Padrão</Button>
              <Button size="lg">Grande</Button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Estados</h3>
            <div className="flex flex-wrap gap-4">
              <Button>Normal</Button>
              <Button disabled>Desabilitado</Button>
              <Button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700">
                Gradiente
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Cores Personalizadas</h3>
            <div className="flex flex-wrap gap-4">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                Roxo
              </Button>
              <Button className="bg-cyan-600 hover:bg-cyan-700 text-white">
                Ciano
              </Button>
              <Button className="bg-pink-600 hover:bg-pink-700 text-white">
                Rosa
              </Button>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                Verde
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Botões com Ícones */}
      <Card>
        <CardHeader>
          <CardTitle>Botões com Ícones</CardTitle>
          <CardDescription>
            Botões com ícones usando o tema personalizado
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-4">
            <Button>
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-label="Adicionar"
              >
                <title>Adicionar</title>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Adicionar
            </Button>
            <Button variant="outline">
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-label="Visualizar"
              >
                <title>Visualizar</title>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
              Visualizar
            </Button>
            <Button variant="secondary">
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-label="Editar"
              >
                <title>Editar</title>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
              Editar
            </Button>
            <Button variant="destructive">
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-label="Excluir"
              >
                <title>Excluir</title>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
              Excluir
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="text-center text-sm text-muted-foreground">
        <p>Tema personalizado aplicado aos botões do shadcn/ui</p>
        <p>Roxo • Ciano • Rosa • Verde • Amarelo</p>
      </div>
    </div>
  );
}
