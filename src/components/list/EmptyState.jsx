import { Link } from 'react-router-dom';
import { Button } from '../ui/button';

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 rounded-2xl border border-dashed border-border bg-card p-8 text-center">
      <img
        src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a"
        alt="Família junta ao pôr do sol"
        className="max-w-3xl rounded-2xl object-cover"
      />
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-primary">余命 (Yomei): Tempo de Vida Compartilhado</h2>
        <p className="max-w-2xl text-sm text-text-muted">
          O Yomei te ajuda a visualizar e valorizar o tempo precioso que você ainda tem para compartilhar com as pessoas
          importantes em sua vida. Em japonês, 余命 (yomei) significa 'tempo de vida restante' - um lembrete para
          apreciarmos cada momento com quem amamos.
        </p>
      </div>
      <Button asChild size="lg">
        <Link to="/register">Cadastrar primeira pessoa</Link>
      </Button>
    </div>
  );
}
