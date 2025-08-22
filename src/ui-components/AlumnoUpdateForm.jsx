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
import { getAlumno } from "../graphql/queries";
import { updateAlumno } from "../graphql/mutations";
const client = generateClient();
export default function AlumnoUpdateForm(props) {
  const {
    id: idProp,
    alumno: alumnoModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    matricula: "",
    nombre: "",
    beca_porcentaje: "",
  };
  const [matricula, setMatricula] = React.useState(initialValues.matricula);
  const [nombre, setNombre] = React.useState(initialValues.nombre);
  const [beca_porcentaje, setBeca_porcentaje] = React.useState(
    initialValues.beca_porcentaje
  );
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = alumnoRecord
      ? { ...initialValues, ...alumnoRecord }
      : initialValues;
    setMatricula(cleanValues.matricula);
    setNombre(cleanValues.nombre);
    setBeca_porcentaje(cleanValues.beca_porcentaje);
    setErrors({});
  };
  const [alumnoRecord, setAlumnoRecord] = React.useState(alumnoModelProp);
  React.useEffect(() => {
    const queryData = async () => {
      const record = idProp
        ? (
            await client.graphql({
              query: getAlumno.replaceAll("__typename", ""),
              variables: { id: idProp },
            })
          )?.data?.getAlumno
        : alumnoModelProp;
      setAlumnoRecord(record);
    };
    queryData();
  }, [idProp, alumnoModelProp]);
  React.useEffect(resetStateValues, [alumnoRecord]);
  const validations = {
    matricula: [{ type: "Required" }],
    nombre: [{ type: "Required" }],
    beca_porcentaje: [],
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
          matricula,
          nombre,
          beca_porcentaje: beca_porcentaje ?? null,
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
            query: updateAlumno.replaceAll("__typename", ""),
            variables: {
              input: {
                id: alumnoRecord.id,
                ...modelFields,
              },
            },
          });
          if (onSuccess) {
            onSuccess(modelFields);
          }
        } catch (err) {
          if (onError) {
            const messages = err.errors.map((e) => e.message).join("\n");
            onError(modelFields, messages);
          }
        }
      }}
      {...getOverrideProps(overrides, "AlumnoUpdateForm")}
      {...rest}
    >
      <TextField
        label="Matricula"
        isRequired={true}
        isReadOnly={false}
        value={matricula}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              matricula: value,
              nombre,
              beca_porcentaje,
            };
            const result = onChange(modelFields);
            value = result?.matricula ?? value;
          }
          if (errors.matricula?.hasError) {
            runValidationTasks("matricula", value);
          }
          setMatricula(value);
        }}
        onBlur={() => runValidationTasks("matricula", matricula)}
        errorMessage={errors.matricula?.errorMessage}
        hasError={errors.matricula?.hasError}
        {...getOverrideProps(overrides, "matricula")}
      ></TextField>
      <TextField
        label="Nombre"
        isRequired={true}
        isReadOnly={false}
        value={nombre}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              matricula,
              nombre: value,
              beca_porcentaje,
            };
            const result = onChange(modelFields);
            value = result?.nombre ?? value;
          }
          if (errors.nombre?.hasError) {
            runValidationTasks("nombre", value);
          }
          setNombre(value);
        }}
        onBlur={() => runValidationTasks("nombre", nombre)}
        errorMessage={errors.nombre?.errorMessage}
        hasError={errors.nombre?.hasError}
        {...getOverrideProps(overrides, "nombre")}
      ></TextField>
      <TextField
        label="Beca porcentaje"
        isRequired={false}
        isReadOnly={false}
        type="number"
        step="any"
        value={beca_porcentaje}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              matricula,
              nombre,
              beca_porcentaje: value,
            };
            const result = onChange(modelFields);
            value = result?.beca_porcentaje ?? value;
          }
          if (errors.beca_porcentaje?.hasError) {
            runValidationTasks("beca_porcentaje", value);
          }
          setBeca_porcentaje(value);
        }}
        onBlur={() => runValidationTasks("beca_porcentaje", beca_porcentaje)}
        errorMessage={errors.beca_porcentaje?.errorMessage}
        hasError={errors.beca_porcentaje?.hasError}
        {...getOverrideProps(overrides, "beca_porcentaje")}
      ></TextField>
      <Flex
        justifyContent="space-between"
        {...getOverrideProps(overrides, "CTAFlex")}
      >
        <Button
          children="Reset"
          type="reset"
          onClick={(event) => {
            event.preventDefault();
            resetStateValues();
          }}
          isDisabled={!(idProp || alumnoModelProp)}
          {...getOverrideProps(overrides, "ResetButton")}
        ></Button>
        <Flex
          gap="15px"
          {...getOverrideProps(overrides, "RightAlignCTASubFlex")}
        >
          <Button
            children="Submit"
            type="submit"
            variation="primary"
            isDisabled={
              !(idProp || alumnoModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
