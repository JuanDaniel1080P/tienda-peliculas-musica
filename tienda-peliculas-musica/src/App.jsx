import { ProductProvider } from './context/ProductContext';
import { Inicio } from './paginas/Inicio';
import './recursos/css/estilos.css'; 

function App() {
  return (
    <ProductProvider>
      <Inicio />
    </ProductProvider>
  );
}

export default App;