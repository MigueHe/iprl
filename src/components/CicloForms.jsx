import React, { useState, useEffect } from 'react';
import { generateClient } from 'aws-amplify/api';
import { CicloEscolarCreateForm, CicloEscolarUpdateForm } from '../ui-components';
import { listCicloEscolars } from '../graphql/queries';

const client = generateClient();

const CicloManager = () => {
  const [editingItem, setEditingItem] = useState(null);
  const [data, setData] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const result = await client.graphql({ query: listCicloEscolars });
      setData(result.data.listCicloEscolars.items);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
  };

  const handleBack = () => {
    setEditingItem(null);
    loadData();
  };

  if (editingItem) {
    return (
      <div>
        <button onClick={handleBack} style={{ marginBottom: '20px', padding: '8px 12px' }}>
          ← Volver a la lista
        </button>
        <CicloEscolarUpdateForm 
          id={editingItem.id}
          onSuccess={handleBack}
          onCancel={handleBack}
        />
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', gap: '20px' }}>
      <div style={{ flex: 1 }}>
        <h3>Crear Ciclo Escolar</h3>
        <CicloEscolarCreateForm onSuccess={loadData} />
      </div>

      <div style={{ flex: 1 }}>
        <h3>Lista de Ciclos Escolares</h3>
        {data.length === 0 ? (
          <p>No hay registros</p>
        ) : (
          <div>
            {data.map(item => (
              <div key={item.id} style={{ 
                border: '1px solid #ccc', 
                padding: '10px', 
                margin: '5px 0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span>{item.anio_inicio} - {item.anio_fin}</span>
                <button 
                  onClick={() => handleEdit(item)}
                  style={{ 
                    padding: '5px 10px',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px'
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

export default CicloManager;