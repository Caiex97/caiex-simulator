'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BookOpen, 
  Clock, 
  Trophy, 
  Target, 
  TrendingUp, 
  Calendar,
  Play,
  BarChart3,
  Users,
  Flame
} from 'lucide-react';
import Link from 'next/link';

// Componentes das telas principais
import { SimulationSelector } from '@/components/simulation/SimulationSelector';
import { UserStats } from '@/components/dashboard/UserStats';
import { StudyPlan } from '@/components/dashboard/StudyPlan';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  // Dados mockados para demonstração
  const userStats = {
    totalStudyTime: 45, // horas
    simulationsCompleted: 12,
    averageScore: 78.5,
    streak: 7,
    currentLevel: 'Intermediário',
    nextGoal: 'ENEM 2024',
  };

  const recentSimulations = [
    { id: '1', exam: 'ENEM', subject: 'Matemática', score: 82, date: '2024-01-15' },
    { id: '2', exam: 'ENEM', subject: 'Linguagens', score: 75, date: '2024-01-14' },
    { id: '3', exam: 'DETRAN', subject: 'Legislação', score: 90, date: '2024-01-13' },
  ];

  const studyGoals = [
    { subject: 'Matemática', current: 75, target: 85, priority: 'high' },
    { subject: 'Ciências da Natureza', current: 68, target: 80, priority: 'medium' },
    { subject: 'Linguagens', current: 82, target: 85, priority: 'low' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-blue-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <BookOpen className="h-8 w-8 text-blue-600" />
                <h1 className="text-2xl font-bold text-gray-900">EduSim</h1>
              </div>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                {userStats.currentLevel}
              </Badge>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Flame className="h-4 w-4 text-orange-500" />
                <span className="font-medium">{userStats.streak} dias</span>
              </div>
              <Button variant="outline" size="sm">
                <Users className="h-4 w-4 mr-2" />
                Ranking
              </Button>
              <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">U</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-[600px]">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="simulate">Simular</TabsTrigger>
            <TabsTrigger value="progress">Progresso</TabsTrigger>
            <TabsTrigger value="plan">Plano de Estudos</TabsTrigger>
          </TabsList>

          {/* Visão Geral */}
          <TabsContent value="overview" className="space-y-6">
            {/* Cards de estatísticas */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Tempo de Estudo</CardTitle>
                  <Clock className="h-4 w-4 text-blue-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{userStats.totalStudyTime}h</div>
                  <p className="text-xs text-muted-foreground">+2h esta semana</p>
                </CardContent>
              </Card>

              <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Simulados</CardTitle>
                  <Trophy className="h-4 w-4 text-yellow-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{userStats.simulationsCompleted}</div>
                  <p className="text-xs text-muted-foreground">+3 este mês</p>
                </CardContent>
              </Card>

              <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Média Geral</CardTitle>
                  <TrendingUp className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{userStats.averageScore}%</div>
                  <p className="text-xs text-muted-foreground">+5% vs mês anterior</p>
                </CardContent>
              </Card>

              <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Próxima Meta</CardTitle>
                  <Target className="h-4 w-4 text-purple-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">ENEM</div>
                  <p className="text-xs text-muted-foreground">Nov 2024</p>
                </CardContent>
              </Card>
            </div>

            {/* Ações rápidas */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Play className="h-5 w-5" />
                    <span>Continuar Estudando</span>
                  </CardTitle>
                  <CardDescription className="text-blue-100">
                    Matemática - Álgebra Linear
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-white text-blue-600 hover:bg-blue-50">
                    Continuar
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BookOpen className="h-5 w-5" />
                    <span>Novo Simulado</span>
                  </CardTitle>
                  <CardDescription className="text-green-100">
                    ENEM - Simulado Completo
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-white text-green-600 hover:bg-green-50">
                    Iniciar
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="h-5 w-5" />
                    <span>Relatórios</span>
                  </CardTitle>
                  <CardDescription className="text-purple-100">
                    Análise detalhada do progresso
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-white text-purple-600 hover:bg-purple-50">
                    Ver Relatórios
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Progresso das metas */}
            <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
              <CardHeader>
                <CardTitle>Metas de Estudo</CardTitle>
                <CardDescription>
                  Acompanhe seu progresso em cada disciplina
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {studyGoals.map((goal, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{goal.subject}</span>
                      <div className="flex items-center space-x-2">
                        <Badge 
                          variant={goal.priority === 'high' ? 'destructive' : goal.priority === 'medium' ? 'default' : 'secondary'}
                          className="text-xs"
                        >
                          {goal.priority === 'high' ? 'Alta' : goal.priority === 'medium' ? 'Média' : 'Baixa'}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {goal.current}% / {goal.target}%
                        </span>
                      </div>
                    </div>
                    <Progress value={goal.current} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Simulados recentes */}
            <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
              <CardHeader>
                <CardTitle>Atividade Recente</CardTitle>
                <CardDescription>
                  Seus últimos simulados e resultados
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentSimulations.map((sim) => (
                    <div key={sim.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <BookOpen className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium">{sim.exam} - {sim.subject}</p>
                          <p className="text-sm text-muted-foreground">{sim.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{sim.score}%</p>
                        <Badge variant={sim.score >= 80 ? 'default' : sim.score >= 60 ? 'secondary' : 'destructive'}>
                          {sim.score >= 80 ? 'Excelente' : sim.score >= 60 ? 'Bom' : 'Precisa Melhorar'}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Simulação */}
          <TabsContent value="simulate">
            <SimulationSelector />
          </TabsContent>

          {/* Progresso */}
          <TabsContent value="progress">
            <UserStats />
          </TabsContent>

          {/* Plano de Estudos */}
          <TabsContent value="plan">
            <StudyPlan />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}