import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { usePeople } from '../hooks/usePeople';
import { PersonForm } from '../components/register/PersonForm';
import { LifeExpectancyCalculator } from '../components/home/LifeExpectancyCalculator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

export default function RegisterPage() {
  const { createMutation, updateMutation, findPerson } = usePeople();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const personId = searchParams.get('id');
  const isEditing = Boolean(personId);
  const [initialValues, setInitialValues] = useState(null);
  const [loading, setLoading] = useState(isEditing);
  const [showCalculator, setShowCalculator] = useState(false);
  const [calculatorCallback, setCalculatorCallback] = useState(null);

  useEffect(() => {
    if (!personId) return;
    let mounted = true;
    setLoading(true);
    findPerson(personId).then((person) => {
      if (mounted) {
        setInitialValues(person);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, [findPerson, personId]);

  const handleSubmit = async (data) => {
    if (isEditing) {
      await updateMutation.mutateAsync({ id: personId, data });
    } else {
      await createMutation.mutateAsync(data);
    }
    navigate('/');
  };

  const handleCancel = () => {
    navigate('/');
  };

  const handleRequestCalculator = (callback) => {
    setCalculatorCallback(() => callback);
    setShowCalculator(true);
  };

  const handleCalculatorResult = (value) => {
    calculatorCallback?.(value);
    setShowCalculator(false);
    setCalculatorCallback(null);
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-primary">{isEditing ? 'Editar pessoa' : 'Cadastrar pessoa'}</h1>
        <p className="text-sm text-text-muted">
          Preencha as informações para calcular quantos encontros ainda pode compartilhar com essa pessoa especial.
        </p>
      </header>
      {showCalculator && (
        <Card>
          <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>Calculadora inteligente</CardTitle>
              <CardDescription>Preencha os campos e deixe a IA estimar a expectativa de vida.</CardDescription>
            </div>
            <Button
              variant="ghost"
              onClick={() => {
                setShowCalculator(false);
                setCalculatorCallback(null);
              }}
            >
              Fechar
            </Button>
          </CardHeader>
          <CardContent>
            <LifeExpectancyCalculator onResult={handleCalculatorResult} />
          </CardContent>
        </Card>
      )}
      <Card>
        <CardContent className="pt-6">
          {loading ? (
            <div className="h-96 animate-pulse rounded-xl bg-primary-light" />
          ) : (
            <PersonForm
              initialValues={initialValues}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              submitting={createMutation.isPending || updateMutation.isPending}
              onRequestCalculator={handleRequestCalculator}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
