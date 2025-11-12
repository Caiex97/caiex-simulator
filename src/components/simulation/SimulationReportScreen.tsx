'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Trophy,
  Target,
  Clock,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  XCircle,
  BarChart3,
  Download,
  Share2,
  RotateCcw
} from 'lucide-react';
import type { SimulationReport, SubjectPerformance } from '@/lib/types';

interface SimulationReportScreenProps {
  report: SimulationReport;
  examType: string;
  onNewSimulation: () => void;
  onReviewMistakes: () => void;
}

export function SimulationReportScreen({ 
  report, 
  examType, 
  onNewSimulation, 
  onReviewMistakes 
}: SimulationReportScreenProps) {
  
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return hours > 0 ? `${hours}h ${minutes}min` : `${minutes}min`;
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBadge = (score: number) => {
    if (score >= 80) return { variant: 'default' as const, text: 'Excelente' };
    if (score >= 60) return { variant: 'secondary' as const, text: 'Bom' };
    return { variant: 'destructive' as const, text: 'Precisa Melhorar' };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header do Relatório */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className={`h-20 w-20 rounded-full flex items-center justify-center ${
              report.score >= 80 ? 'bg-green-100' : report.score >= 60 ? 'bg-yellow-100' : 'bg-red-100'
            }`}>
              <Trophy className={`h-10 w-10 ${getScoreColor(report.score)}`} />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Relatório do Simulado</h1>
          <p className="text-gray-600">{examType} • {new Date().toLocaleDateString('pt-BR')}</p>
        </div>

        {/* Resultado Principal */}
        <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50 mb-8">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className={`text-4xl font-bold mb-2 ${getScoreColor(report.score)}`}>
                  {report.score}%
                </div>
                <p className="text-gray-600">Nota Final</p>
                <Badge {...getScoreBadge(report.score)} className="mt-2">
                  {getScoreBadge(report.score).text}
                </Badge>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {report.correctAnswers}
                </div>
                <p className="text-gray-600">Acertos</p>
                <p className="text-sm text-gray-500 mt-1">
                  de {report.totalQuestions} questões
                </p>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-600 mb-2">
                  {formatTime(report.timeSpent)}
                </div>
                <p className="text-gray-600">Tempo Total</p>
                <p className="text-sm text-gray-500 mt-1">
                  Média: {Math.round(report.timeSpent / report.totalQuestions)}s/questão
                </p>
              </div>
              <div>
                <div className="text-4xl font-bold text-orange-600 mb-2">
                  {report.totalQuestions - report.correctAnswers}
                </div>
                <p className="text-gray-600">Erros</p>
                <p className="text-sm text-gray-500 mt-1">
                  {Math.round(((report.totalQuestions - report.correctAnswers) / report.totalQuestions) * 100)}% do total
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="performance" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="subjects">Por Disciplina</TabsTrigger>
            <TabsTrigger value="analysis">Análise</TabsTrigger>
            <TabsTrigger value="recommendations">Recomendações</TabsTrigger>
          </TabsList>

          {/* Performance Geral */}
          <TabsContent value="performance">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="h-5 w-5 text-blue-600" />
                    <span>Distribuição de Acertos</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Corretas</span>
                      </span>
                      <span className="font-bold">{report.correctAnswers}</span>
                    </div>
                    <Progress value={(report.correctAnswers / report.totalQuestions) * 100} className="h-3" />
                    
                    <div className="flex justify-between items-center">
                      <span className="flex items-center space-x-2">
                        <XCircle className="h-4 w-4 text-red-500" />
                        <span>Incorretas</span>
                      </span>
                      <span className="font-bold">{report.totalQuestions - report.correctAnswers}</span>
                    </div>
                    <Progress 
                      value={((report.totalQuestions - report.correctAnswers) / report.totalQuestions) * 100} 
                      className="h-3" 
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-purple-600" />
                    <span>Gestão do Tempo</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600 mb-1">
                        {Math.round(report.timeSpent / report.totalQuestions)}s
                      </div>
                      <p className="text-sm text-gray-600">Tempo médio por questão</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <div className="font-bold text-blue-600">Rápidas</div>
                        <div className="text-sm text-gray-600">&lt; 60s</div>
                        <div className="text-lg font-bold">12</div>
                      </div>
                      <div className="bg-orange-50 p-3 rounded-lg">
                        <div className="font-bold text-orange-600">Demoradas</div>
                        <div className="text-sm text-gray-600">&gt; 180s</div>
                        <div className="text-lg font-bold">8</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Performance por Disciplina */}
          <TabsContent value="subjects">
            <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5 text-green-600" />
                  <span>Desempenho por Disciplina</span>
                </CardTitle>
                <CardDescription>
                  Análise detalhada do seu desempenho em cada área
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {report.subjectPerformance.map((subject, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="font-semibold text-lg">{subject.subject}</h3>
                        <div className="flex items-center space-x-2">
                          <Badge {...getScoreBadge(subject.percentage)}>
                            {subject.percentage}%
                          </Badge>
                          {subject.percentage >= 75 ? (
                            <TrendingUp className="h-4 w-4 text-green-500" />
                          ) : (
                            <TrendingDown className="h-4 w-4 text-red-500" />
                          )}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">
                            {subject.correct}/{subject.total}
                          </div>
                          <p className="text-sm text-gray-600">Acertos</p>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-purple-600">
                            {Math.round(subject.averageTime)}s
                          </div>
                          <p className="text-sm text-gray-600">Tempo médio</p>
                        </div>
                        <div className="text-center">
                          <div className={`text-2xl font-bold ${getScoreColor(subject.percentage)}`}>
                            {subject.percentage}%
                          </div>
                          <p className="text-sm text-gray-600">Aproveitamento</p>
                        </div>
                      </div>
                      
                      <Progress value={subject.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Análise Detalhada */}
          <TabsContent value="analysis">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    <span>Pontos Fortes</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {report.strengths.map((strength, index) => (
                      <div key={index} className="flex items-center space-x-2 p-2 bg-green-50 rounded-lg">
                        <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-green-800">{strength}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingDown className="h-5 w-5 text-red-600" />
                    <span>Pontos a Melhorar</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {report.weaknesses.map((weakness, index) => (
                      <div key={index} className="flex items-center space-x-2 p-2 bg-red-50 rounded-lg">
                        <XCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                        <span className="text-sm text-red-800">{weakness}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Recomendações */}
          <TabsContent value="recommendations">
            <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5 text-blue-600" />
                  <span>Recomendações Personalizadas</span>
                </CardTitle>
                <CardDescription>
                  Sugestões baseadas no seu desempenho para melhorar seus resultados
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {report.recommendations.map((recommendation, index) => (
                    <div key={index} className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="text-blue-800">{recommendation}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Ações */}
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <Button onClick={onReviewMistakes} className="bg-orange-600 hover:bg-orange-700">
            <RotateCcw className="h-4 w-4 mr-2" />
            Revisar Erros
          </Button>
          <Button onClick={onNewSimulation} className="bg-blue-600 hover:bg-blue-700">
            <Trophy className="h-4 w-4 mr-2" />
            Novo Simulado
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Baixar PDF
          </Button>
          <Button variant="outline">
            <Share2 className="h-4 w-4 mr-2" />
            Compartilhar
          </Button>
        </div>
      </div>
    </div>
  );
}