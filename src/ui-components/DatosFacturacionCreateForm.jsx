/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

/* eslint-disable */
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { createDatosFacturacion } from "../graphql/mutations";
const client = generateClient();
export default function DatosFacturacionCreateForm(props) {
  const {
    clearOnSuccess = true,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    rfc: "",
    razon_social: "",
    direccion: "",
    correo_facturacion: "",
  };
  const [rfc, setRfc] = React.useState(initialValues.rfc);
  const [razon_social, setRazon_social] = React.useState(
    initialValues.razon_social
  );
  const [direccion, setDireccion] = React.useState(initialValues.direccion);
  const [correo_facturacion, setCorreo_facturacion] = React.useState(
    initialValues.correo_facturacion
  );
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    setRfc(initialValues.rfc);
    setRazon_social(initialValues.razon_social);
    setDireccion(initialValues.direccion);
    setCorreo_facturacion(initialValues.correo_facturacion);
    setErrors({});
  };
  const validations = {
    rfc: [{ type: "Required" }],
    razon_social: [{ type: "Required" }],
    direccion: [{ type: "Required" }],
    correo_facturacion: [{ type: "Required" }],
  };
  const runValidationTasks = async (
    fieldName,
    currentValue,
    getDisplayValue
  ) => {
    const value =
      currentValue && getDisplayValue
        ? getDisplayValue(currentValue)
        : currentValue;
    let validationResponse = validateField(value, validations[fieldName]);
    const customValidator = fetchByPath(onValidate, fieldName);
    if (customValidator) {
      validationResponse = await customValidator(value, validationResponse);
    }
    setErrors((errors) => ({ ...errors, [fieldName]: validationResponse }));
    return validationResponse;
  };
  return (
    <Grid
      as="form"
      rowGap="15px"
      columnGap="15px"
      padding="20px"
      onSubmit={async (event) => {
        event.preventDefault();
        let modelFields = {
          rfc,
          razon_social,
          direccion,
          correo_facturacion,
        };
        const validationResponses = await Promise.all(
          Object.keys(validations).reduce((promises, fieldName) => {
            if (Array.isArray(modelFields[fieldName])) {
              promises.push(
                ...modelFields[fieldName].map((item) =>
                  runValidationTasks(fieldName, item)
                )
              );
              return promises;
            }
            promises.push(
              runValidationTasks(fieldName, modelFields[fieldName])
            );
            return promises;
          }, [])
        );
        if (validationResponses.some((r) => r.hasError)) {
          return;
        }
        if (onSubmit) {
          modelFields = onSubmit(modelFields);
        }
        try {
          Object.entries(modelFields).forEach(([key, value]) => {
            if (typeof value === "string" && value === "") {
              modelFields[key] = null;
            }
          });
          await client.graphql({
            query: createDatosFacturacion.replaceAll("__typename", ""),
            variables: {
              input: {
                ...modelFields,
              },
            },
          });
          if (onSuccess) {
            onSuccess(modelFields);
          }
          if (clearOnSuccess) {
            resetStateValues();
          }
        } catch (err) {
          if (onError) {
            const messages = err.errors.map((e) => e.message).join("\n");
            onError(modelFields, messages);
          }
        }
      }}
      {...getOverrideProps(overrides, "DatosFacturacionCreateForm")}
      {...rest}
    >
      <TextField
        label="Rfc"
        isRequired={true}
        isReadOnly={false}
        value={rfc}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              rfc: value,
              razon_social,
              direccion,
              correo_facturacion,
            };
            const result = onChange(modelFields);
            value = result?.rfc ?? value;
          }
          if (errors.rfc?.hasError) {
            runValidationTasks("rfc", value);
          }
          setRfc(value);
        }}
        onBlur={() => runValidationTasks("rfc", rfc)}
        errorMessage={errors.rfc?.errorMessage}
        hasError={errors.rfc?.hasError}
        {...getOverrideProps(overrides, "rfc")}
      ></TextField>
      <TextField
        label="Razon social"
        isRequired={true}
        isReadOnly={false}
        value={razon_social}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              rfc,
              razon_social: value,
              direccion,
              correo_facturacion,
            };
            const result = onChange(modelFields);
            value = result?.razon_social ?? value;
          }
          if (errors.razon_social?.hasError) {
            runValidationTasks("razon_social", value);
          }
          setRazon_social(value);
        }}
        onBlur={() => runValidationTasks("razon_social", razon_social)}
        errorMessage={errors.razon_social?.errorMessage}
        hasError={errors.razon_social?.hasError}
        {...getOverrideProps(overrides, "razon_social")}
      ></TextField>
      <TextField
        label="Direccion"
        isRequired={true}
        isReadOnly={false}
        value={direccion}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              rfc,
              razon_social,
              direccion: value,
              correo_facturacion,
            };
            const result = onChange(modelFields);
            value = result?.direccion ?? value;
          }
          if (errors.direccion?.hasError) {
            runValidationTasks("direccion", value);
          }
          setDireccion(value);
        }}
        onBlur={() => runValidationTasks("direccion", direccion)}
        errorMessage={errors.direccion?.errorMessage}
        hasError={errors.direccion?.hasError}
        {...getOverrideProps(overrides, "direccion")}
      ></TextField>
      <TextField
        label="Correo facturacion"
        isRequired={true}
        isReadOnly={false}
        value={correo_facturacion}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              rfc,
              razon_social,
              direccion,
              correo_facturacion: value,
            };
            const result = onChange(modelFields);
            value = result?.correo_facturacion ?? value;
          }
          if (errors.correo_facturacion?.hasError) {
            runValidationTasks("correo_facturacion", value);
          }
          setCorreo_facturacion(value);
        }}
        onBlur={() =>
          runValidationTasks("correo_facturacion", correo_facturacion)
        }
        errorMessage={errors.correo_facturacion?.errorMessage}
        hasError={errors.correo_facturacion?.hasError}
        {...getOverrideProps(overrides, "correo_facturacion")}
      ></TextField>
      <Flex
        justifyContent="space-between"
        {...getOverrideProps(overrides, "CTAFlex")}
      >
        <Button
          children="Clear"
          type="reset"
          onClick={(event) => {
            event.preventDefault();
            resetStateValues();
          }}
          {...getOverrideProps(overrides, "ClearButton")}
        ></Button>
        <Flex
          gap="15px"
          {...getOverrideProps(overrides, "RightAlignCTASubFlex")}
        >
          <Button
            children="Submit"
            type="submit"
            variation="primary"
            isDisabled={Object.values(errors).some((e) => e?.hasError)}
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
