import { useContext, useState } from 'react';
import { ProductContext } from '../context/ProductContext';
import { ItemProducto } from './ItemProducto';

export const ListaProductos = () => {
  const { productos, busqueda, setBusqueda, eliminarProducto, setProductoEditar } = useContext(ProductContext);
  const [modoVista, setModoVista] = useState('tabla'); // 'tabla' o 'tarjetas'

  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center flex-wrap gap-2 py-3">
        <div className="d-flex align-items-center gap-3">
          <h5 className="mb-0">📦 Catálogo de Productos</h5>
          <div className="btn-group btn-group-sm">
            <button 
              className={`btn ${modoVista === 'tabla' ? 'btn-light' : 'btn-outline-light'}`}
              onClick={() => setModoVista('tabla')}
            >
              📋 Vista Tabla
            </button>
            <button 
              className={`btn ${modoVista === 'tarjetas' ? 'btn-light' : 'btn-outline-light'}`}
              onClick={() => setModoVista('tarjetas')}
            >
              🎬 Vista Tienda Visual
            </button>
          </div>
        </div>

        <div className="w-auto">
          <input
            type="text"
            className="form-control form-control-sm"
            placeholder="🔎 Buscar por código o nombre..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
      </div>

      <div className="card-body p-3">
        {productos.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <p className="fs-5">No se encontraron productos registrados.</p>
          </div>
        ) : modoVista === 'tabla' ? (
          /* VISTA TABLA DE INVENTARIO */
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Código</th>
                  <th>Producto</th>
                  <th>Descripción</th>
                  <th>Precio Original</th>
                  <th>Precio Final</th>
                  <th>Stock</th>
                  <th>Descuento</th>
                  <th className="text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {productos.map(item => (
                  <ItemProducto key={item.codigo} item={item} />
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* VISTA TARJETAS TIPO TIENDA */
          <div className="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-4">
            {productos.map(item => {
              const precioFinal = item.descuento > 0 
                ? item.precio - (item.precio * (item.descuento / 100)) 
                : item.precio;

              return (
                <div key={item.codigo} className="col">
                  <div className="card h-100 shadow-sm border-0">
                    <img 
                      src={item.imagen || '/img/interestelar.jpg'} 
                      className="card-img-top" 
                      alt={item.producto}
                      style={{ height: '220px', objectFit: 'cover' }}
                    />
                    <div className="card-body d-flex flex-column">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="badge bg-secondary">{item.codigo}</span>
                        {item.descuento > 0 && (
                          <span className="badge bg-danger">-{item.descuento}% OFF</span>
                        )}
                      </div>
                      <h6 className="card-title fw-bold text-dark">{item.producto}</h6>
                      <p className="card-text small text-muted flex-grow-1">{item.descripcion}</p>
                      
                      <div className="mb-3">
                        {item.descuento > 0 ? (
                          <div>
                            <span className="text-decoration-line-through text-muted small me-2">${item.precio.toLocaleString('es-CL')}</span>
                            <span className="fw-bold text-success fs-5">${precioFinal.toLocaleString('es-CL')}</span>
                          </div>
                        ) : (
                          <span className="fw-bold fs-5 text-dark">${item.precio.toLocaleString('es-CL')}</span>
                        )}
                        <small className="d-block text-muted mt-1">Stock: {item.cantidad} unidades</small>
                      </div>

                      <div className="btn-group btn-group-sm w-100">
                        <button className="btn btn-outline-warning" onClick={() => setProductoEditar(item)}>
                          ✏️ Editar
                        </button>
                        <button className="btn btn-outline-danger" onClick={() => eliminarProducto(item.codigo)}>
                          🗑️ Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};