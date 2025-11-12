'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calendar,
  Target,
  BookOpen,
  Clock,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Play,
  Settings
} from 'lucide-react';

export function StudyPlan() {
  const [selectedWeek, setSelectedWeek] = useState(1);

  // Dados mockados para demonstração
  const studyPlan = {
    examType: 'ENEM',
    targetDate: '2024-11-03',
    weeklyGoal: 20, // horas
    currentWeek: 1,
    totalWeeks: 32,
  };

  const weeklySchedule = [
    {
      day: 'Segunda',
      subjects: [
        { name: 'Matemática', duration: 2, completed: true, topic: 'Álgebra Linear' },
        { name: 'Português', duration: 1, completed: true, topic: 'Interpretação de Texto' },
      ]
    },
    {
      day: 'Terça',
      subjects: [
        { name: 'Física', duration: 1.5, completed: true, topic: 'Mecânica' },
        { name: 'Química', duration: 1.5, completed: false, topic: 'Química Orgânica' },
      ]
    },
    {
      day: 'Quarta',
      subjects: [
        { name: 'História', duration: 2, completed: false, topic: 'Brasil República' },
        { name: 'Geografia', duration: 1, completed: false, topic: 'Geopolítica' },
      ]
    },
    {
      day: 'Quinta',
      subjects: [
        { name: 'Biologia', duration: 2, completed: false, topic: 'Genética' },
        { name: 'Redação', duration: 1, completed: false, topic: 'Texto Dissertativo' },
      ]
    },
    {
      day: 'Sexta',
      subjects: [
        { name: 'Literatura', duration: 1.5, completed: false, topic: 'Modernismo' },
        { name: 'Filosofia', duration: 1.5, completed: false, topic: 'Ética' },
      ]
    },
    {
      day: 'Sábado',
      subjects: [
        { name: 'Simulado', duration: 4, completed: false, topic: 'ENEM Completo' },
      ]
    },
    {
      day: 'Domingo',
      subjects: [
        { name: 'Revisão', duration: 2, completed: false, topic: 'Pontos Fracos' },
      ]
    },
  ];

  const subjectProgress = [
    { subject: 'Matemática', current: 85, target: 90, priority: 'medium', hoursWeek: 6 },
    { subject: 'Português', current: 78, target: 85, priority: 'high', hoursWeek: 4 },
    { subject: 'Física', current: 72, target: 80, priority: 'high', hoursWeek: 4 },
    { subject: 'Química', current: 68, target: 75, priority: 'high', hoursWeek: 4 },
    { subject: 'História', current: 82, target: 85, priority: 'low', hoursWeek: 3 },
    { subject: 'Geografia', current: 75, target: 80, priority: 'medium', hoursWeek: 3 },
    { subject: 'Biologia', current: 70, target: 78, priority: 'medium', hoursWeek: 4 },
    { subject: 'Redação', current: 76, target: 85, priority: 'high', hoursWeek: 2 },
  ];

  const completedHours = weeklySchedule.reduce((total, day) => {
    return total + day.subjects.reduce((dayTotal, subject) => {
      return dayTotal + (subject.completed ? subject.duration : 0);
    }, 0);
  }, 0);

  const totalHours = weeklySchedule.reduce((total, day) => {
    return total + day.subjects.reduce((dayTotal, subject) => {
      return dayTotal + subject.duration;
    }, 0);
  }, 0);

  return (
    <div className="space-y-6">
      {/* Visão Geral do Plano */}
      <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="h-6 w-6" />
            <span>Plano de Estudos - {studyPlan.examType}</span>
          </CardTitle>
          <CardDescription className="text-blue-100">
            Meta: {studyPlan.targetDate} • Semana {studyPlan.currentWeek} de {studyPlan.totalWeeks}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/20 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="h-5 w-5" />
                <span className="font-medium">Esta Semana</span>
              </div>
              <div className="text-2xl font-bold">{completedHours}h / {totalHours}h</div>
              <Progress value={(completedHours / totalHours) * 100} className="mt-2 bg-white/20" />
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="h-5 w-5" />
                <span className="font-medium">Progresso Geral</span>
              </div>
              <div className="text-2xl font-bold">78%</div>
              <Progress value={78} className="mt-2 bg-white/20" />
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Calendar className="h-5 w-5" />
                <span className="font-medium">Dias Restantes</span>
              </div>
              <div className="text-2xl font-bold">247</div>
              <p className="text-sm text-blue-100">até a prova</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="schedule" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="schedule">Cronograma</TabsTrigger>
          <TabsTrigger value="subjects">Disciplinas</TabsTrigger>
          <TabsTrigger value="adaptive">Adaptativo</TabsTrigger>
        </TabsList>

        {/* Cronograma Semanal */}
        <TabsContent value="schedule">
          <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-blue-600" />
                <span>Cronograma da Semana</span>
              </CardTitle>
              <CardDescription>
                Seu plano de estudos detalhado para os próximos 7 dias
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {weeklySchedule.map((day, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-semibold text-lg">{day.day}</h3>
                      <div className="text-sm text-gray-500">
                        {day.subjects.reduce((total, subject) => total + subject.duration, 0)}h total
                      </div>
                    </div>
                    <div className="space-y-2">
                      {day.subjects.map((subject, subIndex) => (
                        <div key={subIndex} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className={`h-3 w-3 rounded-full ${subject.completed ? 'bg-green-500' : 'bg-gray-300'}`} />
                            <div>
                              <p className="font-medium">{subject.name}</p>
                              <p className="text-sm text-gray-600">{subject.topic}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className="text-xs">
                              {subject.duration}h
                            </Badge>
                            {subject.completed ? (
                              <CheckCircle className="h-5 w-5 text-green-500" />
                            ) : (
                              <Button size="sm" variant="outline">
                                <Play className="h-4 w-4 mr-1" />
                                Iniciar
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Progresso por Disciplina */}
        <TabsContent value="subjects">
          <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5 text-green-600" />
                <span>Progresso por Disciplina</span>
              </CardTitle>
              <CardDescription>
                Acompanhe seu desenvolvimento em cada matéria
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {subjectProgress.map((subject, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-semibold">{subject.subject}</h3>
                      <Badge 
                        variant={subject.priority === 'high' ? 'destructive' : subject.priority === 'medium' ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {subject.priority === 'high' ? 'Alta' : subject.priority === 'medium' ? 'Média' : 'Baixa'}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Atual: {subject.current}%</span>
                        <span>Meta: {subject.target}%</span>
                      </div>
                      <Progress value={subject.current} className="h-2" />
                      <div className="flex justify-between items-center text-sm text-gray-600">
                        <span>{subject.hoursWeek}h/semana</span>
                        <span>{subject.target - subject.current > 0 ? `+${subject.target - subject.current}%` : 'Meta atingida'}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sistema Adaptativo */}
        <TabsContent value="adaptive">
          <div className="space-y-6">
            <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="h-5 w-5 text-purple-600" />
                  <span>Sistema Adaptativo</span>
                </CardTitle>
                <CardDescription>
                  O sistema ajusta automaticamente seu plano baseado no seu desempenho
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrendingUp className="h-5 w-5 text-blue-600" />
                      <h4 className="font-semibold text-blue-900">Recomendações Atuais</h4>
                    </div>
                    <ul className="space-y-2 text-sm text-blue-800">
                      <li>• Aumentar tempo de Química em 1h/semana (baixo desempenho)</li>
                      <li>• Focar em questões de Física - Mecânica (erro recorrente)</li>
                      <li>• Manter ritmo atual em Matemática (bom progresso)</li>
                      <li>• Adicionar mais redações práticas (meta não atingida)</li>
                    </ul>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <div className="flex items-center space-x-2 mb-2">
                      <AlertCircle className="h-5 w-5 text-yellow-600" />
                      <h4 className="font-semibold text-yellow-900">Alertas</h4>
                    </div>
                    <ul className="space-y-2 text-sm text-yellow-800">
                      <li>• Você está 2h atrás da meta semanal</li>
                      <li>• Química precisa de atenção especial</li>
                      <li>• Considere fazer mais simulados completos</li>
                    </ul>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <div className="flex items-center space-x-2 mb-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <h4 className="font-semibold text-green-900">Pontos Fortes</h4>
                    </div>
                    <ul className="space-y-2 text-sm text-green-800">
                      <li>• Excelente consistência em Matemática</li>
                      <li>• Boa evolução em História</li>
                      <li>• Mantendo sequência de estudos</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
              <CardHeader>
                <CardTitle>Configurações do Sistema</CardTitle>
                <CardDescription>
                  Personalize como o sistema adapta seu plano de estudos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Repetição Espaçada</h4>
                      <p className="text-sm text-gray-600">Revise questões erradas automaticamente</p>
                    </div>
                    <Button variant="outline" size="sm">Ativo</Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Ajuste de Dificuldade</h4>
                      <p className="text-sm text-gray-600">Adapta dificuldade baseado no desempenho</p>
                    </div>
                    <Button variant="outline" size="sm">Ativo</Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Foco em Pontos Fracos</h4>
                      <p className="text-sm text-gray-600">Prioriza matérias com baixo desempenho</p>
                    </div>
                    <Button variant="outline" size="sm">Ativo</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}