/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const createNota = /* GraphQL */ `
  mutation CreateNota(
    $input: CreateNotaInput!
    $condition: ModelNotaConditionInput
  ) {
    createNota(input: $input, condition: $condition) {
      id
      contenido
      alumnoID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const updateNota = /* GraphQL */ `
  mutation UpdateNota(
    $input: UpdateNotaInput!
    $condition: ModelNotaConditionInput
  ) {
    updateNota(input: $input, condition: $condition) {
      id
      contenido
      alumnoID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const deleteNota = /* GraphQL */ `
  mutation DeleteNota(
    $input: DeleteNotaInput!
    $condition: ModelNotaConditionInput
  ) {
    deleteNota(input: $input, condition: $condition) {
      id
      contenido
      alumnoID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const createConvenioPago = /* GraphQL */ `
  mutation CreateConvenioPago(
    $input: CreateConvenioPagoInput!
    $condition: ModelConvenioPagoConditionInput
  ) {
    createConvenioPago(input: $input, condition: $condition) {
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
export const updateConvenioPago = /* GraphQL */ `
  mutation UpdateConvenioPago(
    $input: UpdateConvenioPagoInput!
    $condition: ModelConvenioPagoConditionInput
  ) {
    updateConvenioPago(input: $input, condition: $condition) {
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
export const deleteConvenioPago = /* GraphQL */ `
  mutation DeleteConvenioPago(
    $input: DeleteConvenioPagoInput!
    $condition: ModelConvenioPagoConditionInput
  ) {
    deleteConvenioPago(input: $input, condition: $condition) {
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
export const createPago = /* GraphQL */ `
  mutation CreatePago(
    $input: CreatePagoInput!
    $condition: ModelPagoConditionInput
  ) {
    createPago(input: $input, condition: $condition) {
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
export const updatePago = /* GraphQL */ `
  mutation UpdatePago(
    $input: UpdatePagoInput!
    $condition: ModelPagoConditionInput
  ) {
    updatePago(input: $input, condition: $condition) {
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
export const deletePago = /* GraphQL */ `
  mutation DeletePago(
    $input: DeletePagoInput!
    $condition: ModelPagoConditionInput
  ) {
    deletePago(input: $input, condition: $condition) {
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
export const createConceptoPago = /* GraphQL */ `
  mutation CreateConceptoPago(
    $input: CreateConceptoPagoInput!
    $condition: ModelConceptoPagoConditionInput
  ) {
    createConceptoPago(input: $input, condition: $condition) {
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
export const updateConceptoPago = /* GraphQL */ `
  mutation UpdateConceptoPago(
    $input: UpdateConceptoPagoInput!
    $condition: ModelConceptoPagoConditionInput
  ) {
    updateConceptoPago(input: $input, condition: $condition) {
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
export const deleteConceptoPago = /* GraphQL */ `
  mutation DeleteConceptoPago(
    $input: DeleteConceptoPagoInput!
    $condition: ModelConceptoPagoConditionInput
  ) {
    deleteConceptoPago(input: $input, condition: $condition) {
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
export const createSemestre = /* GraphQL */ `
  mutation CreateSemestre(
    $input: CreateSemestreInput!
    $condition: ModelSemestreConditionInput
  ) {
    createSemestre(input: $input, condition: $condition) {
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
export const updateSemestre = /* GraphQL */ `
  mutation UpdateSemestre(
    $input: UpdateSemestreInput!
    $condition: ModelSemestreConditionInput
  ) {
    updateSemestre(input: $input, condition: $condition) {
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
export const deleteSemestre = /* GraphQL */ `
  mutation DeleteSemestre(
    $input: DeleteSemestreInput!
    $condition: ModelSemestreConditionInput
  ) {
    deleteSemestre(input: $input, condition: $condition) {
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
export const createCicloEscolar = /* GraphQL */ `
  mutation CreateCicloEscolar(
    $input: CreateCicloEscolarInput!
    $condition: ModelCicloEscolarConditionInput
  ) {
    createCicloEscolar(input: $input, condition: $condition) {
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
export const updateCicloEscolar = /* GraphQL */ `
  mutation UpdateCicloEscolar(
    $input: UpdateCicloEscolarInput!
    $condition: ModelCicloEscolarConditionInput
  ) {
    updateCicloEscolar(input: $input, condition: $condition) {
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
export const deleteCicloEscolar = /* GraphQL */ `
  mutation DeleteCicloEscolar(
    $input: DeleteCicloEscolarInput!
    $condition: ModelCicloEscolarConditionInput
  ) {
    deleteCicloEscolar(input: $input, condition: $condition) {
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
export const createDatosFacturacion = /* GraphQL */ `
  mutation CreateDatosFacturacion(
    $input: CreateDatosFacturacionInput!
    $condition: ModelDatosFacturacionConditionInput
  ) {
    createDatosFacturacion(input: $input, condition: $condition) {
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
export const updateDatosFacturacion = /* GraphQL */ `
  mutation UpdateDatosFacturacion(
    $input: UpdateDatosFacturacionInput!
    $condition: ModelDatosFacturacionConditionInput
  ) {
    updateDatosFacturacion(input: $input, condition: $condition) {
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
export const deleteDatosFacturacion = /* GraphQL */ `
  mutation DeleteDatosFacturacion(
    $input: DeleteDatosFacturacionInput!
    $condition: ModelDatosFacturacionConditionInput
  ) {
    deleteDatosFacturacion(input: $input, condition: $condition) {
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
export const createAlumno = /* GraphQL */ `
  mutation CreateAlumno(
    $input: CreateAlumnoInput!
    $condition: ModelAlumnoConditionInput
  ) {
    createAlumno(input: $input, condition: $condition) {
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
export const updateAlumno = /* GraphQL */ `
  mutation UpdateAlumno(
    $input: UpdateAlumnoInput!
    $condition: ModelAlumnoConditionInput
  ) {
    updateAlumno(input: $input, condition: $condition) {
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
export const deleteAlumno = /* GraphQL */ `
  mutation DeleteAlumno(
    $input: DeleteAlumnoInput!
    $condition: ModelAlumnoConditionInput
  ) {
    deleteAlumno(input: $input, condition: $condition) {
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
