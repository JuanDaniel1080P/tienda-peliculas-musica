import { FormularioProducto } from '../componentes/FormularioProducto';
import { ListaProductos } from '../componentes/ListaProductos';

export const Inicio = () => {
  return (
    <div className="container py-4">
      <header className="pb-3 mb-4 border-bottom d-flex align-items-center justify-content-between">
        <h1 className="h3 mb-0 text-dark">🎬 Tienda Digital - Películas & Música</h1>
        <span className="badge bg-primary fs-6">EVA 4 - Front End</span>
      </header>

      <main>
        <FormularioProducto />
        <ListaProductos />
      </main>
    </div>
  );
};