/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const onCreateNota = /* GraphQL */ `
  subscription OnCreateNota($filter: ModelSubscriptionNotaFilterInput) {
    onCreateNota(filter: $filter) {
      id
      contenido
      alumnoID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateNota = /* GraphQL */ `
  subscription OnUpdateNota($filter: ModelSubscriptionNotaFilterInput) {
    onUpdateNota(filter: $filter) {
      id
      contenido
      alumnoID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteNota = /* GraphQL */ `
  subscription OnDeleteNota($filter: ModelSubscriptionNotaFilterInput) {
    onDeleteNota(filter: $filter) {
      id
      contenido
      alumnoID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onCreateConvenioPago = /* GraphQL */ `
  subscription OnCreateConvenioPago(
    $filter: ModelSubscriptionConvenioPagoFilterInput
  ) {
    onCreateConvenioPago(filter: $filter) {
      id
      descripcion
      fecha_inicio
      fecha_fin
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateConvenioPago = /* GraphQL */ `
  subscription OnUpdateConvenioPago(
    $filter: ModelSubscriptionConvenioPagoFilterInput
  ) {
    onUpdateConvenioPago(filter: $filter) {
      id
      descripcion
      fecha_inicio
      fecha_fin
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteConvenioPago = /* GraphQL */ `
  subscription OnDeleteConvenioPago(
    $filter: ModelSubscriptionConvenioPagoFilterInput
  ) {
    onDeleteConvenioPago(filter: $filter) {
      id
      descripcion
      fecha_inicio
      fecha_fin
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onCreatePago = /* GraphQL */ `
  subscription OnCreatePago($filter: ModelSubscriptionPagoFilterInput) {
    onCreatePago(filter: $filter) {
      id
      fecha_pago
      monto_pagado
      metodo_pago
      referencia
      factura_emitida
      conceptopagoID
      semestreID
      alumnoID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdatePago = /* GraphQL */ `
  subscription OnUpdatePago($filter: ModelSubscriptionPagoFilterInput) {
    onUpdatePago(filter: $filter) {
      id
      fecha_pago
      monto_pagado
      metodo_pago
      referencia
      factura_emitida
      conceptopagoID
      semestreID
      alumnoID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeletePago = /* GraphQL */ `
  subscription OnDeletePago($filter: ModelSubscriptionPagoFilterInput) {
    onDeletePago(filter: $filter) {
      id
      fecha_pago
      monto_pagado
      metodo_pago
      referencia
      factura_emitida
      conceptopagoID
      semestreID
      alumnoID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onCreateConceptoPago = /* GraphQL */ `
  subscription OnCreateConceptoPago(
    $filter: ModelSubscriptionConceptoPagoFilterInput
  ) {
    onCreateConceptoPago(filter: $filter) {
      id
      nombre_concepto
      monto_base
      id_pago {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateConceptoPago = /* GraphQL */ `
  subscription OnUpdateConceptoPago(
    $filter: ModelSubscriptionConceptoPagoFilterInput
  ) {
    onUpdateConceptoPago(filter: $filter) {
      id
      nombre_concepto
      monto_base
      id_pago {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteConceptoPago = /* GraphQL */ `
  subscription OnDeleteConceptoPago(
    $filter: ModelSubscriptionConceptoPagoFilterInput
  ) {
    onDeleteConceptoPago(filter: $filter) {
      id
      nombre_concepto
      monto_base
      id_pago {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onCreateSemestre = /* GraphQL */ `
  subscription OnCreateSemestre($filter: ModelSubscriptionSemestreFilterInput) {
    onCreateSemestre(filter: $filter) {
      id
      numero
      cicloescolarID
      id_pago {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateSemestre = /* GraphQL */ `
  subscription OnUpdateSemestre($filter: ModelSubscriptionSemestreFilterInput) {
    onUpdateSemestre(filter: $filter) {
      id
      numero
      cicloescolarID
      id_pago {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteSemestre = /* GraphQL */ `
  subscription OnDeleteSemestre($filter: ModelSubscriptionSemestreFilterInput) {
    onDeleteSemestre(filter: $filter) {
      id
      numero
      cicloescolarID
      id_pago {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onCreateCicloEscolar = /* GraphQL */ `
  subscription OnCreateCicloEscolar(
    $filter: ModelSubscriptionCicloEscolarFilterInput
  ) {
    onCreateCicloEscolar(filter: $filter) {
      id
      anio_inicio
      anio_fin
      id_semestre {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateCicloEscolar = /* GraphQL */ `
  subscription OnUpdateCicloEscolar(
    $filter: ModelSubscriptionCicloEscolarFilterInput
  ) {
    onUpdateCicloEscolar(filter: $filter) {
      id
      anio_inicio
      anio_fin
      id_semestre {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteCicloEscolar = /* GraphQL */ `
  subscription OnDeleteCicloEscolar(
    $filter: ModelSubscriptionCicloEscolarFilterInput
  ) {
    onDeleteCicloEscolar(filter: $filter) {
      id
      anio_inicio
      anio_fin
      id_semestre {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onCreateDatosFacturacion = /* GraphQL */ `
  subscription OnCreateDatosFacturacion(
    $filter: ModelSubscriptionDatosFacturacionFilterInput
  ) {
    onCreateDatosFacturacion(filter: $filter) {
      id
      rfc
      razon_social
      direccion
      correo_facturacion
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onUpdateDatosFacturacion = /* GraphQL */ `
  subscription OnUpdateDatosFacturacion(
    $filter: ModelSubscriptionDatosFacturacionFilterInput
  ) {
    onUpdateDatosFacturacion(filter: $filter) {
      id
      rfc
      razon_social
      direccion
      correo_facturacion
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onDeleteDatosFacturacion = /* GraphQL */ `
  subscription OnDeleteDatosFacturacion(
    $filter: ModelSubscriptionDatosFacturacionFilterInput
  ) {
    onDeleteDatosFacturacion(filter: $filter) {
      id
      rfc
      razon_social
      direccion
      correo_facturacion
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const onCreateAlumno = /* GraphQL */ `
  subscription OnCreateAlumno($filter: ModelSubscriptionAlumnoFilterInput) {
    onCreateAlumno(filter: $filter) {
      id
      matricula
      nombre
      beca_porcentaje
      id_datos_fact {
        id
        rfc
        razon_social
        direccion
        correo_facturacion
        createdAt
        updatedAt
        __typename
      }
      id_pago {
        nextToken
        __typename
      }
      id_convenio {
        id
        descripcion
        fecha_inicio
        fecha_fin
        createdAt
        updatedAt
        __typename
      }
      id_notas {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      alumnoId_datos_factId
      alumnoId_convenioId
      __typename
    }
  }
`;
export const onUpdateAlumno = /* GraphQL */ `
  subscription OnUpdateAlumno($filter: ModelSubscriptionAlumnoFilterInput) {
    onUpdateAlumno(filter: $filter) {
      id
      matricula
      nombre
      beca_porcentaje
      id_datos_fact {
        id
        rfc
        razon_social
        direccion
        correo_facturacion
        createdAt
        updatedAt
        __typename
      }
      id_pago {
        nextToken
        __typename
      }
      id_convenio {
        id
        descripcion
        fecha_inicio
        fecha_fin
        createdAt
        updatedAt
        __typename
      }
      id_notas {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      alumnoId_datos_factId
      alumnoId_convenioId
      __typename
    }
  }
`;
export const onDeleteAlumno = /* GraphQL */ `
  subscription OnDeleteAlumno($filter: ModelSubscriptionAlumnoFilterInput) {
    onDeleteAlumno(filter: $filter) {
      id
      matricula
      nombre
      beca_porcentaje
      id_datos_fact {
        id
        rfc
        razon_social
        direccion
        correo_facturacion
        createdAt
        updatedAt
        __typename
      }
      id_pago {
        nextToken
        __typename
      }
      id_convenio {
        id
        descripcion
        fecha_inicio
        fecha_fin
        createdAt
        updatedAt
        __typename
      }
      id_notas {
        nextToken
        __typename
      }
      createdAt
      updatedAt
      alumnoId_datos_factId
      alumnoId_convenioId
      __typename
    }
  }
`;
