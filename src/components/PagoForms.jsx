import React, { useState, useEffect } from 'react';
import { generateClient } from 'aws-amplify/api';
import { createPago, updatePago } from '../graphql/mutations';
import { listPagos, listAlumnos, listConceptoPagos, listSemestres } from '../graphql/queries';

const client = generateClient();

const PagoManager = () => {
  const [editingItem, setEditingItem] = useState(null);
  const [data, setData] = useState([]);
  const [options, setOptions] = useState({
    alumnos: [],
    conceptos: [],
    semestres: []
  });
  const [formData, setFormData] = useState({
    alumnoID: '',
    conceptopagoID: '',
    semestreID: '',
    fecha_pago: '',
    monto_pagado: '',
    metodo_pago: 'Efectivo',
    referencia: '',
    factura_emitida: false
  });
  const [searchAlumno, setSearchAlumno] = useState('');

  useEffect(() => {
    loadData();
    loadOptions();
  }, []);

  const loadData = async () => {
    try {
      const result = await client.graphql({ query: listPagos });
      setData(result.data.listPagos.items);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const loadOptions = async () => {
    try {
      const [alumnosRes, conceptosRes, semestresRes] = await Promise.all([
        client.graphql({ query: listAlumnos }),
        client.graphql({ query: listConceptoPagos }),
        client.graphql({ query: listSemestres })
      ]);

      setOptions({
        alumnos: alumnosRes.data.listAlumnos.items,
        conceptos: conceptosRes.data.listConceptoPagos.items,
        semestres: semestresRes.data.listSemestres.items
      });
    } catch (error) {
      console.error('Error loading options:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await client.graphql({
          query: updatePago,
          variables: {
            input: {
              id: editingItem.id,
              ...formData,
              monto_pagado: parseFloat(formData.monto_pagado)
            }
          }
        });
      } else {
        await client.graphql({
          query: createPago,
          variables: {
            input: {
              ...formData,
              monto_pagado: parseFloat(formData.monto_pagado)
            }
          }
        });
      }
      handleBack();
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      alumnoID: item.alumnoID,
      conceptopagoID: item.conceptopagoID,
      semestreID: item.semestreID,
      fecha_pago: item.fecha_pago,
      monto_pagado: item.monto_pagado,
      metodo_pago: item.metodo_pago,
      referencia: item.referencia,
      factura_emitida: item.factura_emitida
    });
  };

  const handleBack = () => {
    setEditingItem(null);
    setFormData({
      alumnoID: '', conceptopagoID: '', semestreID: '', fecha_pago: '',
      monto_pagado: '', metodo_pago: 'Efectivo', referencia: '', factura_emitida: false
    });
    setSearchAlumno('');
    loadData();
  };

  const filteredAlumnos = options.alumnos.filter(alumno => 
    alumno.nombre.toLowerCase().includes(searchAlumno.toLowerCase()) ||
    alumno.matricula.toLowerCase().includes(searchAlumno.toLowerCase())
  );

  useEffect(() => {
    if (filteredAlumnos.length === 1 && searchAlumno.length > 0) {
      setFormData({...formData, alumnoID: filteredAlumnos[0].id});
    } else if (searchAlumno.length === 0) {
      setFormData({...formData, alumnoID: ''});
    }
  }, [searchAlumno, filteredAlumnos]);

  const getAlumnoName = (id) => {
    const alumno = options.alumnos.find(a => a.id === id);
    return alumno ? `${alumno.matricula} - ${alumno.nombre}` : 'N/A';
  };

  const getConceptoName = (id) => {
    const concepto = options.conceptos.find(c => c.id === id);
    return concepto ? concepto.nombre_concepto : 'N/A';
  };

  const getSemestreNumber = (id) => {
    const semestre = options.semestres.find(s => s.id === id);
    return semestre ? `Semestre ${semestre.numero}` : 'N/A';
  };

  return (
    <div style={{ display: 'flex', gap: '20px' }}>
      <div style={{ flex: 1 }}>
        <h3>{editingItem ? 'Editar Pago' : 'Crear Pago'}</h3>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '10px' }}>
            <input
              type="text"
              placeholder="Buscar alumno por nombre o matrícula..."
              value={searchAlumno}
              onChange={(e) => setSearchAlumno(e.target.value)}
              style={{ width: '100%', padding: '8px', marginBottom: '5px' }}
            />
            <select
              value={formData.alumnoID}
              onChange={(e) => setFormData({...formData, alumnoID: e.target.value})}
              required
              style={{ width: '100%', padding: '8px' }}
            >
              <option value="">Seleccionar Alumno</option>
              {filteredAlumnos.map(alumno => (
                <option key={alumno.id} value={alumno.id}>
                  {alumno.matricula} - {alumno.nombre}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '10px' }}>
            <select
              value={formData.conceptopagoID}
              onChange={(e) => setFormData({...formData, conceptopagoID: e.target.value})}
              required
              style={{ width: '100%', padding: '8px' }}
            >
              <option value="">Seleccionar Concepto</option>
              {options.conceptos.map(concepto => (
                <option key={concepto.id} value={concepto.id}>
                  {concepto.nombre_concepto} - ${concepto.monto_base}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '10px' }}>
            <select
              value={formData.semestreID}
              onChange={(e) => setFormData({...formData, semestreID: e.target.value})}
              required
              style={{ width: '100%', padding: '8px' }}
            >
              <option value="">Seleccionar Semestre</option>
              {options.semestres.map(semestre => (
                <option key={semestre.id} value={semestre.id}>
                  Semestre {semestre.numero}
                </option>
              ))}
            </select>
          </div>

          <input
            type="date"
            value={formData.fecha_pago}
            onChange={(e) => setFormData({...formData, fecha_pago: e.target.value})}
            required
            style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
          />

          <input
            type="number"
            placeholder="Monto pagado"
            value={formData.monto_pagado}
            onChange={(e) => setFormData({...formData, monto_pagado: e.target.value})}
            step="0.01"
            min="0"
            required
            style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
          />

          <select
            value={formData.metodo_pago}
            onChange={(e) => setFormData({...formData, metodo_pago: e.target.value})}
            style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
          >
            <option value="Efectivo">Efectivo</option>
            <option value="Transferencia">Transferencia</option>
            <option value="Tarjeta">Tarjeta</option>
            <option value="Cheque">Cheque</option>
          </select>

          <input
            type="text"
            placeholder="Referencia"
            value={formData.referencia}
            onChange={(e) => setFormData({...formData, referencia: e.target.value})}
            required
            style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
          />

          <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
            <input
              type="checkbox"
              checked={formData.factura_emitida}
              onChange={(e) => setFormData({...formData, factura_emitida: e.target.checked})}
              style={{ marginRight: '8px' }}
            />
            Factura emitida
          </label>

          <div>
            <button type="submit" style={{ padding: '8px 16px', marginRight: '10px' }}>
              {editingItem ? 'Actualizar' : 'Crear'}
            </button>
            {editingItem && (
              <button type="button" onClick={handleBack} style={{ padding: '8px 16px' }}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      <div style={{ flex: 1 }}>
        <h3>Lista de Pagos</h3>
        {data.length === 0 ? (
          <p>No hay registros</p>
        ) : (
          <div>
            {data.map(item => (
              <div key={item.id} style={{ 
                border: '1px solid #ccc', 
                padding: '10px', 
                margin: '5px 0'
              }}>
                <div><strong>Alumno:</strong> {getAlumnoName(item.alumnoID)}</div>
                <div><strong>Concepto:</strong> {getConceptoName(item.conceptopagoID)}</div>
                <div><strong>Semestre:</strong> {getSemestreNumber(item.semestreID)}</div>
                <div><strong>Monto:</strong> ${item.monto_pagado}</div>
                <div><strong>Fecha:</strong> {item.fecha_pago}</div>
                <button 
                  onClick={() => handleEdit(item)}
                  style={{ 
                    padding: '5px 10px',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    marginTop: '5px'
                  }}
                >
                  Editar
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PagoManager;