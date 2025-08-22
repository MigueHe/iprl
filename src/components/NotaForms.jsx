import React, { useState, useEffect } from 'react';
import { generateClient } from 'aws-amplify/api';
import { createNota, updateNota } from '../graphql/mutations';
import { listNotas, listAlumnos } from '../graphql/queries';

const client = generateClient();

const NotaManager = () => {
  const [editingItem, setEditingItem] = useState(null);
  const [data, setData] = useState([]);
  const [alumnos, setAlumnos] = useState([]);
  const [formData, setFormData] = useState({
    alumnoID: '',
    contenido: ''
  });
  const [searchAlumno, setSearchAlumno] = useState('');

  useEffect(() => {
    loadData();
    loadAlumnos();
  }, []);

  const loadData = async () => {
    try {
      const result = await client.graphql({ query: listNotas });
      setData(result.data.listNotas.items);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const loadAlumnos = async () => {
    try {
      const result = await client.graphql({ query: listAlumnos });
      setAlumnos(result.data.listAlumnos.items);
    } catch (error) {
      console.error('Error loading alumnos:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await client.graphql({
          query: updateNota,
          variables: {
            input: {
              id: editingItem.id,
              contenido: formData.contenido,
              alumnoID: formData.alumnoID
            }
          }
        });
      } else {
        await client.graphql({
          query: createNota,
          variables: {
            input: formData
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
      contenido: item.contenido
    });
  };

  const handleBack = () => {
    setEditingItem(null);
    setFormData({ alumnoID: '', contenido: '' });
    setSearchAlumno('');
    loadData();
  };

  const filteredAlumnos = alumnos.filter(alumno => 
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
    const alumno = alumnos.find(a => a.id === id);
    return alumno ? `${alumno.matricula} - ${alumno.nombre}` : 'N/A';
  };

  return (
    <div style={{ display: 'flex', gap: '20px' }}>
      <div style={{ flex: 1 }}>
        <h3>{editingItem ? 'Editar Nota' : 'Crear Nota'}</h3>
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

          <textarea
            placeholder="Contenido de la nota"
            value={formData.contenido}
            onChange={(e) => setFormData({...formData, contenido: e.target.value})}
            required
            rows="4"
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
        <h3>Lista de Notas</h3>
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
                <div><strong>Nota:</strong> {item.contenido}</div>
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

export default NotaManager;