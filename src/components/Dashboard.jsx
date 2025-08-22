import React, { useState } from 'react';
import AlumnoForms from './AlumnoForms';
import ConceptoForms from './ConceptoForms';
import CicloForms from './CicloForms';
import ConvenioForms from './ConvenioForms';
import FacturacionForms from './FacturacionForms';
import PagoForms from './PagoForms';
import SemestreForms from './SemestreForms';
import NotaForms from './NotaForms';

const Dashboard = () => {
  const [activeView, setActiveView] = useState('alumno');

  const views = {
    alumno: { component: AlumnoForms, title: 'Alumnos' },
    concepto: { component: ConceptoForms, title: 'Conceptos de Pago' },
    ciclo: { component: CicloForms, title: 'Ciclos Escolares' },
    semestre: { component: SemestreForms, title: 'Semestres' },
    convenio: { component: ConvenioForms, title: 'Convenios de Pago' },
    facturacion: { component: FacturacionForms, title: 'Datos de Facturación' },
    pago: { component: PagoForms, title: 'Pagos' },
    nota: { component: NotaForms, title: 'Notas' }
  };

  const ActiveComponent = views[activeView].component;

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        {Object.entries(views).map(([key, view]) => (
          <button
            key={key}
            onClick={() => setActiveView(key)}
            style={{ 
              margin: '5px', 
              padding: '8px 12px',
              backgroundColor: activeView === key ? '#007bff' : '#f8f9fa',
              color: activeView === key ? 'white' : 'black',
              border: '1px solid #ccc',
              borderRadius: '4px'
            }}
          >
            {view.title}
          </button>
        ))}
      </div>

      <ActiveComponent />
    </div>
  );
};

export default Dashboard;