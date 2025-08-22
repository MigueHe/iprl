/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const getNota = /* GraphQL */ `
  query GetNota($id: ID!) {
    getNota(id: $id) {
      id
      contenido
      alumnoID
      createdAt
      updatedAt
      __typename
    }
  }
`;
export const listNotas = /* GraphQL */ `
  query ListNotas(
    $filter: ModelNotaFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listNotas(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        contenido
        alumnoID
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const notasByAlumnoID = /* GraphQL */ `
  query NotasByAlumnoID(
    $alumnoID: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelNotaFilterInput
    $limit: Int
    $nextToken: String
  ) {
    notasByAlumnoID(
      alumnoID: $alumnoID
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        contenido
        alumnoID
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getConvenioPago = /* GraphQL */ `
  query GetConvenioPago($id: ID!) {
    getConvenioPago(id: $id) {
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
export const listConvenioPagos = /* GraphQL */ `
  query ListConvenioPagos(
    $filter: ModelConvenioPagoFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listConvenioPagos(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        descripcion
        fecha_inicio
        fecha_fin
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getPago = /* GraphQL */ `
  query GetPago($id: ID!) {
    getPago(id: $id) {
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
export const listPagos = /* GraphQL */ `
  query ListPagos(
    $filter: ModelPagoFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listPagos(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const pagosByConceptopagoID = /* GraphQL */ `
  query PagosByConceptopagoID(
    $conceptopagoID: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelPagoFilterInput
    $limit: Int
    $nextToken: String
  ) {
    pagosByConceptopagoID(
      conceptopagoID: $conceptopagoID
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const pagosBySemestreID = /* GraphQL */ `
  query PagosBySemestreID(
    $semestreID: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelPagoFilterInput
    $limit: Int
    $nextToken: String
  ) {
    pagosBySemestreID(
      semestreID: $semestreID
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const pagosByAlumnoID = /* GraphQL */ `
  query PagosByAlumnoID(
    $alumnoID: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelPagoFilterInput
    $limit: Int
    $nextToken: String
  ) {
    pagosByAlumnoID(
      alumnoID: $alumnoID
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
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
      nextToken
      __typename
    }
  }
`;
export const getConceptoPago = /* GraphQL */ `
  query GetConceptoPago($id: ID!) {
    getConceptoPago(id: $id) {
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
export const listConceptoPagos = /* GraphQL */ `
  query ListConceptoPagos(
    $filter: ModelConceptoPagoFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listConceptoPagos(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        nombre_concepto
        monto_base
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getSemestre = /* GraphQL */ `
  query GetSemestre($id: ID!) {
    getSemestre(id: $id) {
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
export const listSemestres = /* GraphQL */ `
  query ListSemestres(
    $filter: ModelSemestreFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listSemestres(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        numero
        cicloescolarID
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const semestresByCicloescolarID = /* GraphQL */ `
  query SemestresByCicloescolarID(
    $cicloescolarID: ID!
    $sortDirection: ModelSortDirection
    $filter: ModelSemestreFilterInput
    $limit: Int
    $nextToken: String
  ) {
    semestresByCicloescolarID(
      cicloescolarID: $cicloescolarID
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        numero
        cicloescolarID
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getCicloEscolar = /* GraphQL */ `
  query GetCicloEscolar($id: ID!) {
    getCicloEscolar(id: $id) {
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
export const listCicloEscolars = /* GraphQL */ `
  query ListCicloEscolars(
    $filter: ModelCicloEscolarFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listCicloEscolars(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        anio_inicio
        anio_fin
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getDatosFacturacion = /* GraphQL */ `
  query GetDatosFacturacion($id: ID!) {
    getDatosFacturacion(id: $id) {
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
export const listDatosFacturacions = /* GraphQL */ `
  query ListDatosFacturacions(
    $filter: ModelDatosFacturacionFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listDatosFacturacions(
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        rfc
        razon_social
        direccion
        correo_facturacion
        createdAt
        updatedAt
        __typename
      }
      nextToken
      __typename
    }
  }
`;
export const getAlumno = /* GraphQL */ `
  query GetAlumno($id: ID!) {
    getAlumno(id: $id) {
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
export const listAlumnos = /* GraphQL */ `
  query ListAlumnos(
    $filter: ModelAlumnoFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listAlumnos(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        matricula
        nombre
        beca_porcentaje
        createdAt
        updatedAt
        alumnoId_datos_factId
        alumnoId_convenioId
        __typename
      }
      nextToken
      __typename
    }
  }
`;
