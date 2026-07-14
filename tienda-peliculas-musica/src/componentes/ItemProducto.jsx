import { useContext } from 'react';
import { ProductContext } from '../context/ProductContext';

export const ItemProducto = ({ item }) => {
  const { eliminarProducto, setProductoEditar } = useContext(ProductContext);

  const precioFinal = item.descuento > 0 
    ? item.precio - (item.precio * (item.descuento / 100)) 
    : item.precio;

  return (
    <tr>
      <td><code>{item.codigo}</code></td>
      <td>
        <div className="d-flex align-items-center gap-2">
          {item.imagen && (
            <img 
              src={item.imagen} 
              alt={item.producto} 
              style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} 
            />
          )}
          <strong>{item.producto}</strong>
        </div>
      </td>
      <td><small className="text-muted">{item.descripcion}</small></td>
      <td>
        {item.descuento > 0 ? (
          <div>
            <span className="text-decoration-line-through text-muted me-2">${item.precio}</span>
            <span className="fw-bold text-success">${precioFinal.toFixed(0)}</span>
          </div>
        ) : (
          <span>${item.precio}</span>
        )}
      </td>
      <td>
        <span className={`badge ${item.cantidad > 5 ? 'bg-secondary' : 'bg-danger'}`}>
          {item.cantidad} un.
        </span>
      </td>
      <td>{item.descuento > 0 ? `${item.descuento}%` : '-'}</td>
      <td>
        <div className="btn-group btn-group-sm">
          <button className="btn btn-outline-warning" onClick={() => setProductoEditar(item)}>
            Editar
          </button>
          <button className="btn btn-outline-danger" onClick={() => eliminarProducto(item.codigo)}>
            Eliminar
          </button>
        </div>
      </td>
    </tr>
  );
};