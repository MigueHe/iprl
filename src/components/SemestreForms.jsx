import React, { useState, useEffect } from 'react';
import { generateClient } from 'aws-amplify/api';
import { createSemestre, updateSemestre } from '../graphql/mutations';
import { listSemestres, listCicloEscolars } from '../graphql/queries';

const client = generateClient();

const SemestreManager = () => {
  const [editingItem, setEditingItem] = useState(null);
  const [data, setData] = useState([]);
  const [ciclos, setCiclos] = useState([]);
  const [formData, setFormData] = useState({
    numero: '',
    cicloescolarID: ''
  });

  useEffect(() => {
    loadData();
    loadCiclos();
  }, []);

  const loadData = async () => {
    try {
      const result = await client.graphql({ query: listSemestres });
      setData(result.data.listSemestres.items);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const loadCiclos = async () => {
    try {
      const result = await client.graphql({ query: listCicloEscolars });
      setCiclos(result.data.listCicloEscolars.items);
    } catch (error) {
      console.error('Error loading ciclos:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await client.graphql({
          query: updateSemestre,
          variables: {
            input: {
              id: editingItem.id,
              numero: parseInt(formData.numero),
              cicloescolarID: formData.cicloescolarID
            }
          }
        });
      } else {
        await client.graphql({
          query: createSemestre,
          variables: {
            input: {
              numero: parseInt(formData.numero),
              cicloescolarID: formData.cicloescolarID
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
      numero: item.numero,
      cicloescolarID: item.cicloescolarID
    });
  };

  const handleBack = () => {
    setEditingItem(null);
    setFormData({ numero: '', cicloescolarID: '' });
    loadData();
  };

  const getCicloName = (id) => {
    const ciclo = ciclos.find(c => c.id === id);
    return ciclo ? `${ciclo.anio_inicio} - ${ciclo.anio_fin}` : 'N/A';
  };

  return (
    <div style={{ display: 'flex', gap: '20px' }}>
      <div style={{ flex: 1 }}>
        <h3>{editingItem ? 'Editar Semestre' : 'Crear Semestre'}</h3>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '10px' }}>
            <select
              value={formData.cicloescolarID}
              onChange={(e) => setFormData({...formData, cicloescolarID: e.target.value})}
              required
              style={{ width: '100%', padding: '8px' }}
            >
              <option value="">Seleccionar Ciclo Escolar</option>
              {ciclos.map(ciclo => (
                <option key={ciclo.id} value={ciclo.id}>
                  {ciclo.anio_inicio} - {ciclo.anio_fin}
                </option>
              ))}
            </select>
          </div>

          <input
            type="number"
            placeholder="Número de semestre"
            value={formData.numero}
            onChange={(e) => setFormData({...formData, numero: e.target.value})}
            min="1"
            max="10"
            required
            style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
          />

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
        <h3>Lista de Semestres</h3>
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
                <div><strong>Semestre:</strong> {item.numero}</div>
                <div><strong>Ciclo:</strong> {getCicloName(item.cicloescolarID)}</div>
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

export default SemestreManager;