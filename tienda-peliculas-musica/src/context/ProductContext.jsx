import { createContext, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const ProductContext = createContext();

const imagenesDisponibles = [
  { nombre: 'Interstellar', ruta: '/img/interestelar.jpg' },
  { nombre: 'Coldplay - Viva La Vida', ruta: '/img/viva la vida coldplay.jpg' },
  { nombre: 'Matrix', ruta: '/img/matrix.jpg' },
  { nombre: 'Batman', ruta: '/img/batman.jpg' },
  { nombre: '300', ruta: '/img/300.jpg' },
  { nombre: 'El Origen (Inception)', ruta: '/img/el_origen.jpg' },
  { nombre: 'Forrest Gump', ruta: '/img/forrest_gump.jpg' },
  { nombre: 'La La Land', ruta: '/img/la_la_land.jpg' },
  { nombre: 'Logan', ruta: '/img/logan.jpg' },
  { nombre: 'Michael Jackson - Bad', ruta: '/img/michael_jackson_bad.jpg' }
];

const productosIniciales = [
  {
    codigo: 'PEL-001',
    producto: 'Interstellar',
    descripcion: 'Película en formato digital 4K Ultra HD',
    precio: 12990,
    cantidad: 15,
    descuento: 10,
    imagen: '/img/interestelar.jpg'
  },
  {
    codigo: 'MUS-001',
    producto: 'Coldplay - Viva La Vida',
    descripcion: 'Álbum digital en alta fidelidad (FLAC)',
    precio: 8990,
    cantidad: 25,
    descuento: 15,
    imagen: '/img/viva la vida coldplay.jpg'
  },
  {
    codigo: 'PEL-002',
    producto: 'Matrix',
    descripcion: 'Edición Remasterizada Digital',
    precio: 10990,
    cantidad: 8,
    descuento: 0,
    imagen: '/img/matrix.jpg'
  }
];

export const ProductProvider = ({ children }) => {
  const [productos, setProductos] = useLocalStorage('productos_tienda', productosIniciales);
  const [productoEditar, setProductoEditar] = useState(null);
  const [busqueda, setBusqueda] = useState('');

  const agregarProducto = (nuevoProducto) => {
    setProductos([...productos, nuevoProducto]);
  };

  const eliminarProducto = (codigo) => {
    setProductos(productos.filter(p => p.codigo !== codigo));
  };

  const actualizarProducto = (productoActualizado) => {
    setProductos(productos.map(p => p.codigo === productoActualizado.codigo ? productoActualizado : p));
    setProductoEditar(null);
  };

  const productosFiltrados = productos.filter(p => 
    p.producto.toLowerCase().includes(busqueda.toLowerCase()) ||
    p.codigo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <ProductContext.Provider value={{
      productos: productosFiltrados,
      agregarProducto,
      eliminarProducto,
      actualizarProducto,
      productoEditar,
      setProductoEditar,
      busqueda,
      setBusqueda,
      imagenesDisponibles
    }}>
      {children}
    </ProductContext.Provider>
  );
};