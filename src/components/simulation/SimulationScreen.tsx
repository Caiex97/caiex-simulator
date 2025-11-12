'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { 
  Clock, 
  ChevronLeft, 
  ChevronRight,
  Flag,
  BookOpen,
  CheckCircle,
  XCircle,
  RotateCcw
} from 'lucide-react';
import type { Question, Answer } from '@/lib/types';

interface SimulationScreenProps {
  examType: 'ENEM' | 'SARESP' | 'DETRAN';
  questions: Question[];
  onComplete: (answers: Answer[]) => void;
}

export function SimulationScreen({ examType, questions, onComplete }: SimulationScreenProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [markedForReview, setMarkedForReview] = useState<boolean[]>(new Array(questions.length).fill(false));
  const [timeRemaining, setTimeRemaining] = useState(180 * 60); // 3 horas em segundos
  const [startTime] = useState(Date.now());

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 0) {
          handleFinishSimulation();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Carregar resposta salva ao mudar de questão
  useEffect(() => {
    const savedAnswer = answers.find(a => a.questionId === questions[currentQuestion]?.id);
    setSelectedAnswer(savedAnswer?.selectedAnswer || '');
  }, [currentQuestion, answers, questions]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (value: string) => {
    setSelectedAnswer(value);
    
    const questionId = questions[currentQuestion].id;
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    
    const newAnswer: Answer = {
      questionId,
      selectedAnswer: value,
      isCorrect: value === questions[currentQuestion].correctAnswer,
      timeSpent,
      markedForReview: markedForReview[currentQuestion]
    };

    setAnswers(prev => {
      const filtered = prev.filter(a => a.questionId !== questionId);
      return [...filtered, newAnswer];
    });
  };

  const handleMarkForReview = () => {
    const newMarked = [...markedForReview];
    newMarked[currentQuestion] = !newMarked[currentQuestion];
    setMarkedForReview(newMarked);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleFinishSimulation = () => {
    onComplete(answers);
  };

  const getQuestionStatus = (index: number) => {
    const hasAnswer = answers.some(a => a.questionId === questions[index].id);
    const isMarked = markedForReview[index];
    
    if (isMarked) return 'marked';
    if (hasAnswer) return 'answered';
    return 'unanswered';
  };

  const answeredCount = answers.length;
  const markedCount = markedForReview.filter(Boolean).length;

  if (!questions[currentQuestion]) {
    return <div>Carregando...</div>;
  }

  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header com Timer e Progresso */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-blue-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <BookOpen className="h-6 w-6 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">{examType} - Simulado</h1>
              <Badge variant="outline">
                Questão {currentQuestion + 1} de {questions.length}
              </Badge>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-red-500" />
                <span className={`font-mono text-lg font-bold ${timeRemaining < 600 ? 'text-red-600' : 'text-gray-700'}`}>
                  {formatTime(timeRemaining)}
                </span>
              </div>
              <Button variant="outline" size="sm" onClick={handleFinishSimulation}>
                Finalizar Prova
              </Button>
            </div>
          </div>
          
          {/* Barra de Progresso */}
          <div className="pb-4">
            <Progress value={(answeredCount / questions.length) * 100} className="h-2" />
            <div className="flex justify-between text-xs text-gray-600 mt-1">
              <span>Respondidas: {answeredCount}</span>
              <span>Marcadas: {markedCount}</span>
              <span>Restantes: {questions.length - answeredCount}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Painel de Navegação */}
          <div className="lg:col-span-1">
            <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50 sticky top-24">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Navegação</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 gap-2">
                  {questions.map((_, index) => {
                    const status = getQuestionStatus(index);
                    return (
                      <button
                        key={index}
                        onClick={() => setCurrentQuestion(index)}
                        className={`
                          h-8 w-8 rounded text-xs font-medium transition-all
                          ${currentQuestion === index 
                            ? 'ring-2 ring-blue-500 bg-blue-100' 
                            : ''
                          }
                          ${status === 'answered' 
                            ? 'bg-green-100 text-green-800' 
                            : status === 'marked'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }
                        `}
                      >
                        {index + 1}
                      </button>
                    );
                  })}
                </div>
                
                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="h-3 w-3 bg-green-100 rounded"></div>
                    <span>Respondida</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-3 w-3 bg-yellow-100 rounded"></div>
                    <span>Marcada</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-3 w-3 bg-gray-100 rounded"></div>
                    <span>Não respondida</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Questão Principal */}
          <div className="lg:col-span-3">
            <Card className="bg-white/70 backdrop-blur-sm border-blue-200/50">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">
                      Questão {currentQuestion + 1}
                    </CardTitle>
                    <CardDescription>
                      {question.subject} • {question.topic} • {question.difficulty}
                    </CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleMarkForReview}
                    className={markedForReview[currentQuestion] ? 'bg-yellow-100 text-yellow-800' : ''}
                  >
                    <Flag className="h-4 w-4 mr-1" />
                    {markedForReview[currentQuestion] ? 'Desmarcada' : 'Marcar'}
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Enunciado */}
                <div className="prose max-w-none">
                  <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                    {question.statement}
                  </p>
                  {question.image && (
                    <div className="my-4">
                      <img 
                        src={question.image} 
                        alt="Imagem da questão" 
                        className="max-w-full h-auto rounded-lg border"
                      />
                    </div>
                  )}
                </div>

                {/* Alternativas */}
                {question.alternatives && (
                  <div className="space-y-3">
                    <RadioGroup value={selectedAnswer} onValueChange={handleAnswerSelect}>
                      {question.alternatives.map((alternative) => (
                        <div key={alternative.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                          <RadioGroupItem value={alternative.letter} id={alternative.id} className="mt-1" />
                          <Label htmlFor={alternative.id} className="flex-1 cursor-pointer">
                            <span className="font-medium text-blue-600 mr-2">{alternative.letter})</span>
                            <span className="text-gray-800">{alternative.text}</span>
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                )}

                {/* Navegação */}
                <div className="flex justify-between items-center pt-6 border-t">
                  <Button
                    variant="outline"
                    onClick={handlePreviousQuestion}
                    disabled={currentQuestion === 0}
                  >
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Anterior
                  </Button>

                  <div className="flex space-x-2">
                    {selectedAnswer && (
                      <Button variant="outline" onClick={() => setSelectedAnswer('')}>
                        <RotateCcw className="h-4 w-4 mr-1" />
                        Limpar
                      </Button>
                    )}
                  </div>

                  <Button
                    onClick={handleNextQuestion}
                    disabled={currentQuestion === questions.length - 1}
                  >
                    Próxima
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}