import { useState, useContext, useEffect } from 'react';
import { ProductContext } from '../context/ProductContext';

export const FormularioProducto = () => {
  const { agregarProducto, productoEditar, actualizarProducto, setProductoEditar, imagenesDisponibles } = useContext(ProductContext);

  const estadoInicial = {
    codigo: '',
    producto: '',
    descripcion: '',
    precio: '',
    cantidad: '',
    descuento: 0,
    imagen: '/img/interestelar.jpg'
  };

  const [form, setForm] = useState(estadoInicial);

  useEffect(() => {
    if (productoEditar) {
      setForm(productoEditar);
    } else {
      setForm(estadoInicial);
    }
  }, [productoEditar]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.codigo || !form.producto || !form.precio) {
      alert('Por favor completa los campos obligatorios.');
      return;
    }

    if (productoEditar) {
      actualizarProducto({
        ...form,
        precio: Number(form.precio),
        cantidad: Number(form.cantidad),
        descuento: Number(form.descuento)
      });
    } else {
      agregarProducto({
        ...form,
        precio: Number(form.precio),
        cantidad: Number(form.cantidad),
        descuento: Number(form.descuento)
      });
    }
    setForm(estadoInicial);
  };

  return (
    <div className="card shadow-sm border-0 mb-4 bg-light">
      <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">{productoEditar ? '✏️ Modificar Producto' : '➕ Agregar Nuevo Producto Digital'}</h5>
        {productoEditar && <span className="badge bg-warning text-dark">Modo Edición</span>}
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label fw-bold">Código</label>
              <input
                type="text"
                name="codigo"
                className="form-control"
                value={form.codigo}
                onChange={handleChange}
                disabled={!!productoEditar}
                placeholder="Ej: PEL-004"
                required
              />
            </div>
            <div className="col-md-5">
              <label className="form-label fw-bold">Nombre del Producto</label>
              <input
                type="text"
                name="producto"
                className="form-control"
                value={form.producto}
                onChange={handleChange}
                placeholder="Ej: Batman The Dark Knight"
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label fw-bold">Portada / Carátula</label>
              <select 
                name="imagen" 
                className="form-select" 
                value={form.imagen} 
                onChange={handleChange}
              >
                {imagenesDisponibles.map((img, idx) => (
                  <option key={idx} value={img.ruta}>{img.nombre}</option>
                ))}
              </select>
            </div>
            <div className="col-12">
              <label className="form-label fw-bold">Descripción</label>
              <textarea
                name="descripcion"
                className="form-control"
                rows="2"
                value={form.descripcion}
                onChange={handleChange}
                placeholder="Detalles del producto (Formato 4K, Audio FLAC, Calidad remasterizada...)"
              ></textarea>
            </div>
            <div className="col-md-4">
              <label className="form-label fw-bold">Precio ($ CLP)</label>
              <input
                type="number"
                name="precio"
                className="form-control"
                value={form.precio}
                onChange={handleChange}
                min="0"
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label fw-bold">Stock (Cantidad)</label>
              <input
                type="number"
                name="cantidad"
                className="form-control"
                value={form.cantidad}
                onChange={handleChange}
                min="0"
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label fw-bold">Descuento (%)</label>
              <input
                type="number"
                name="descuento"
                className="form-control"
                value={form.descuento}
                onChange={handleChange}
                min="0"
                max="100"
              />
            </div>
          </div>
          <div className="mt-4 d-flex gap-2">
            <button type="submit" className={`btn ${productoEditar ? 'btn-warning' : 'btn-primary'} px-4`}>
              {productoEditar ? 'Guardar Cambios' : 'Registrar en Inventario'}
            </button>
            {productoEditar && (
              <button type="button" className="btn btn-outline-secondary" onClick={() => setProductoEditar(null)}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};