import React, { useState, useEffect } from 'react';
import { generateClient } from 'aws-amplify/api';
import { ConvenioPagoCreateForm, ConvenioPagoUpdateForm } from '../ui-components';
import { listConvenioPagos } from '../graphql/queries';

const client = generateClient();

const ConvenioManager = () => {
  const [editingItem, setEditingItem] = useState(null);
  const [data, setData] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const result = await client.graphql({ query: listConvenioPagos });
      setData(result.data.listConvenioPagos.items);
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
        <ConvenioPagoUpdateForm 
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
        <h3>Crear Convenio de Pago</h3>
        <ConvenioPagoCreateForm onSuccess={loadData} />
      </div>

      <div style={{ flex: 1 }}>
        <h3>Lista de Convenios de Pago</h3>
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
                <span>{item.descripcion}</span>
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

export default ConvenioManager;