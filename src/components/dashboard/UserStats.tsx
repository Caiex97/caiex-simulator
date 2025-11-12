'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  TrendingDown,
  Clock,
  Target,
  Trophy,
  Calendar,
  BarChart3,
  Award
} from 'lucide-react';

export function UserStats() {
  // Dados mockados para demonstração
  const stats = {
    totalStudyTime: 127, // horas
    thisWeekTime: 8.5,
    simulationsCompleted: 45,
    averageScore: 78.5,
    bestScore: 94,
    streak: 12,
    badges: 8,
    ranking: {
      position: 127,
      city: 'São Paulo',
      state: 'SP',
      improvement: '+15'
    }
  };

  const subjectPerformance = [
    { subject: 'Matemática', score: 85, trend: 'up', improvement: '+12%' },
    { subject: 'Linguagens', score: 78, trend: 'up', improvement: '+8%' },
    { subject: 'Ciências Humanas', score: 72, trend: 'down', improvement: '-3%' },
    { subject: 'Ciências da Natureza', score: 80, trend: 'up', improvement: '+15%' },
    { subject: 'Redação', score: 76, trend: 'up', improvement: '+5%' },
  ];

  const monthlyProgress = [
    { month: 'Jan', score: 65, time: 15 },
    { month: 'Fev', score: 68, time: 18 },
    { month: 'Mar', score: 72, time: 22 },
    { month: 'Abr', score: 75, time: 25 },
    { month: 'Mai', score: 78, time: 28 },
    { month: 'Jun', score: 78, time: 31 },
  ];

  const recentAchievements = [
    { name: 'Primeira Semana', description: 'Complete 7 dias consecutivos', date: '2024-01-15', icon: '🔥' },
    { name: 'Matemático', description: 'Acerte 90% em Matemática', date: '2024-01-12', icon: '🧮' },
    { name: 'Persistente', description: '50 simulados completados', date: '2024-01-10', icon: '💪' },
    { name: 'Velocista', description: 'Complete simulado em tempo recorde', date: '2024-01-08', icon: '⚡' },
  ];

  return (
    <div className="space-y-6">
      {/* Estatísticas Gerais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tempo Total</CardTitle>
            <Clock className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalStudyTime}h</div>
            <p className="text-xs text-blue-100">
              +{stats.thisWeekTime}h esta semana
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Média Geral</CardTitle>
            <Target className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.averageScore}%</div>
            <p className="text-xs text-green-100">
              Melhor: {stats.bestScore}%
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Simulados</CardTitle>
            <Trophy className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.simulationsCompleted}</div>
            <p className="text-xs text-purple-100">
              Sequência: {stats.streak} dias
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ranking</CardTitle>
            <Award className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">#{stats.ranking.position}</div>
            <p className="text-xs text-orange-100">
              {stats.ranking.city}, {stats.ranking.state} ({stats.ranking.improvement})
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Performance por Disciplina */}
      <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="h-5 w-5 text-blue-600" />
            <span>Performance por Disciplina</span>
          </CardTitle>
          <CardDescription>
            Seu desempenho detalhado em cada área de conhecimento
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {subjectPerformance.map((subject, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">{subject.subject}</span>
                    <div className="flex items-center space-x-1">
                      {subject.trend === 'up' ? (
                        <TrendingUp className="h-4 w-4 text-green-500" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-red-500" />
                      )}
                      <span className={`text-sm ${subject.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                        {subject.improvement}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-lg">{subject.score}%</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Progress value={subject.score} className="flex-1 h-2" />
                  <Badge variant={subject.score >= 80 ? 'default' : subject.score >= 60 ? 'secondary' : 'destructive'}>
                    {subject.score >= 80 ? 'Excelente' : subject.score >= 60 ? 'Bom' : 'Melhorar'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Progresso Mensal */}
      <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-green-600" />
            <span>Evolução Mensal</span>
          </CardTitle>
          <CardDescription>
            Acompanhe sua evolução ao longo dos meses
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-6 gap-4">
              {monthlyProgress.map((month, index) => (
                <div key={index} className="text-center">
                  <div className="bg-blue-100 rounded-lg p-3 mb-2">
                    <div className="text-lg font-bold text-blue-900">{month.score}%</div>
                    <div className="text-xs text-blue-600">{month.time}h</div>
                  </div>
                  <div className="text-sm font-medium text-gray-600">{month.month}</div>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-sm text-gray-500 mt-4">
              <span>Score médio</span>
              <span>Tempo de estudo</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Conquistas Recentes */}
      <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Trophy className="h-5 w-5 text-yellow-600" />
            <span>Conquistas Recentes</span>
          </CardTitle>
          <CardDescription>
            Suas últimas medalhas e marcos alcançados
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentAchievements.map((achievement, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                <div className="text-2xl">{achievement.icon}</div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{achievement.name}</h4>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                  <p className="text-xs text-gray-500 mt-1">{achievement.date}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Metas e Objetivos */}
      <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="h-5 w-5 text-purple-600" />
            <span>Metas Atuais</span>
          </CardTitle>
          <CardDescription>
            Objetivos definidos para os próximos meses
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold text-purple-900">ENEM 2024</h4>
                <Badge className="bg-purple-100 text-purple-800">Em Progresso</Badge>
              </div>
              <p className="text-sm text-purple-700 mb-3">Meta: 750 pontos • Prazo: Novembro 2024</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progresso geral</span>
                  <span>78% / 85%</span>
                </div>
                <Progress value={78} className="h-2" />
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold text-green-900">Sequência de Estudos</h4>
                <Badge className="bg-green-100 text-green-800">Ativo</Badge>
              </div>
              <p className="text-sm text-green-700 mb-3">Meta: 30 dias consecutivos • Atual: {stats.streak} dias</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Dias consecutivos</span>
                  <span>{stats.streak} / 30</span>
                </div>
                <Progress value={(stats.streak / 30) * 100} className="h-2" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}