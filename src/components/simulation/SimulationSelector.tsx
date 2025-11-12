'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BookOpen, 
  Clock, 
  Target, 
  Zap,
  RefreshCw,
  Play,
  Settings,
  Users,
  Trophy
} from 'lucide-react';
import { EXAM_CONFIGS, STUDY_MODES } from '@/lib/types';
import type { ExamType, StudyMode } from '@/lib/types';

export function SimulationSelector() {
  const [selectedExam, setSelectedExam] = useState<ExamType>('ENEM');
  const [selectedMode, setSelectedMode] = useState<StudyMode>('complete');
  const [selectedSubject, setSelectedSubject] = useState<string>('');

  const examConfig = EXAM_CONFIGS[selectedExam];

  const handleStartSimulation = () => {
    // Aqui seria a navegação para a tela de simulado
    console.log('Iniciando simulado:', { selectedExam, selectedMode, selectedSubject });
  };

  return (
    <div className="space-y-6">
      {/* Seleção de Exame */}
      <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="h-5 w-5 text-blue-600" />
            <span>Escolha seu Exame</span>
          </CardTitle>
          <CardDescription>
            Selecione o tipo de prova que deseja treinar
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(EXAM_CONFIGS).map(([key, config]) => (
              <Card 
                key={key}
                className={`cursor-pointer transition-all duration-200 ${
                  selectedExam === key 
                    ? 'ring-2 ring-blue-500 bg-blue-50' 
                    : 'hover:bg-gray-50'
                }`}
                onClick={() => setSelectedExam(key as ExamType)}
              >
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">{config.name}</CardTitle>
                  <CardDescription className="text-sm">
                    {config.totalQuestions} questões • {Math.floor(config.duration / 60)}h{config.duration % 60 > 0 ? `${config.duration % 60}min` : ''}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-1">
                    {config.subjects.slice(0, 2).map((subject) => (
                      <Badge key={subject} variant="secondary" className="text-xs">
                        {subject}
                      </Badge>
                    ))}
                    {config.subjects.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{config.subjects.length - 2}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Modos de Estudo */}
      <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="h-5 w-5 text-green-600" />
            <span>Modo de Estudo</span>
          </CardTitle>
          <CardDescription>
            Como você quer estudar hoje?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedMode} onValueChange={(value) => setSelectedMode(value as StudyMode)}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="complete" className="flex items-center space-x-2">
                <Trophy className="h-4 w-4" />
                <span className="hidden sm:inline">Completo</span>
              </TabsTrigger>
              <TabsTrigger value="subject" className="flex items-center space-x-2">
                <BookOpen className="h-4 w-4" />
                <span className="hidden sm:inline">Disciplina</span>
              </TabsTrigger>
              <TabsTrigger value="review" className="flex items-center space-x-2">
                <RefreshCw className="h-4 w-4" />
                <span className="hidden sm:inline">Revisão</span>
              </TabsTrigger>
              <TabsTrigger value="quick" className="flex items-center space-x-2">
                <Zap className="h-4 w-4" />
                <span className="hidden sm:inline">Rápido</span>
              </TabsTrigger>
            </TabsList>

            <div className="mt-6">
              <TabsContent value="complete" className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-900">Simulado Completo</h3>
                  <p className="text-sm text-blue-700 mt-1">
                    Experimente a prova real com {examConfig.totalQuestions} questões em {Math.floor(examConfig.duration / 60)}h{examConfig.duration % 60 > 0 ? `${examConfig.duration % 60}min` : ''}.
                    Cronômetro oficial e ambiente controlado.
                  </p>
                  <div className="flex items-center space-x-4 mt-3 text-sm text-blue-600">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{Math.floor(examConfig.duration / 60)}h{examConfig.duration % 60 > 0 ? `${examConfig.duration % 60}min` : ''}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Target className="h-4 w-4" />
                      <span>{examConfig.totalQuestions} questões</span>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="subject" className="space-y-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-green-900">Estudo por Disciplina</h3>
                  <p className="text-sm text-green-700 mt-1">
                    Foque em uma matéria específica para aprofundar seus conhecimentos.
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Selecione a disciplina:</label>
                  <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                    <SelectTrigger>
                      <SelectValue placeholder="Escolha uma disciplina" />
                    </SelectTrigger>
                    <SelectContent>
                      {examConfig.subjects.map((subject) => (
                        <SelectItem key={subject} value={subject}>
                          {subject}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </TabsContent>

              <TabsContent value="review" className="space-y-4">
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-900">Revisão Espaçada</h3>
                  <p className="text-sm text-purple-700 mt-1">
                    Revise questões que você errou anteriormente usando o sistema de repetição espaçada.
                  </p>
                  <div className="flex items-center space-x-4 mt-3 text-sm text-purple-600">
                    <div className="flex items-center space-x-1">
                      <RefreshCw className="h-4 w-4" />
                      <span>Algoritmo adaptativo</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Target className="h-4 w-4" />
                      <span>Foco nas dificuldades</span>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="quick" className="space-y-4">
                <div className="bg-orange-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-orange-900">Treino Rápido</h3>
                  <p className="text-sm text-orange-700 mt-1">
                    Sessão rápida de 10-20 questões para manter o ritmo de estudos.
                  </p>
                  <div className="flex items-center space-x-4 mt-3 text-sm text-orange-600">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>15-30 min</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Zap className="h-4 w-4" />
                      <span>10-20 questões</span>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </CardContent>
      </Card>

      {/* Configurações Avançadas */}
      <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5 text-gray-600" />
            <span>Configurações</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Nível de Dificuldade</label>
              <Select defaultValue="mixed">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="easy">Fácil</SelectItem>
                  <SelectItem value="medium">Médio</SelectItem>
                  <SelectItem value="hard">Difícil</SelectItem>
                  <SelectItem value="mixed">Misto (Recomendado)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Ano das Questões</label>
              <Select defaultValue="all">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2022">2022</SelectItem>
                  <SelectItem value="recent">Últimos 3 anos</SelectItem>
                  <SelectItem value="all">Todos os anos</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Botão de Iniciar */}
      <div className="flex justify-center">
        <Button 
          size="lg" 
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3"
          onClick={handleStartSimulation}
        >
          <Play className="h-5 w-5 mr-2" />
          Iniciar {STUDY_MODES[selectedMode]}
        </Button>
      </div>

      {/* Estatísticas Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Simulados Hoje</p>
                <p className="text-2xl font-bold">3</p>
              </div>
              <BookOpen className="h-8 w-8 text-blue-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Média Semanal</p>
                <p className="text-2xl font-bold">82%</p>
              </div>
              <Trophy className="h-8 w-8 text-green-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Ranking</p>
                <p className="text-2xl font-bold">#127</p>
              </div>
              <Users className="h-8 w-8 text-purple-200" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}