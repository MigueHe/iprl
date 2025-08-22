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
import { getConvenioPago } from "../graphql/queries";
import { updateConvenioPago } from "../graphql/mutations";
const client = generateClient();
export default function ConvenioPagoUpdateForm(props) {
  const {
    id: idProp,
    convenioPago: convenioPagoModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    descripcion: "",
    fecha_inicio: "",
    fecha_fin: "",
  };
  const [descripcion, setDescripcion] = React.useState(
    initialValues.descripcion
  );
  const [fecha_inicio, setFecha_inicio] = React.useState(
    initialValues.fecha_inicio
  );
  const [fecha_fin, setFecha_fin] = React.useState(initialValues.fecha_fin);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = convenioPagoRecord
      ? { ...initialValues, ...convenioPagoRecord }
      : initialValues;
    setDescripcion(cleanValues.descripcion);
    setFecha_inicio(cleanValues.fecha_inicio);
    setFecha_fin(cleanValues.fecha_fin);
    setErrors({});
  };
  const [convenioPagoRecord, setConvenioPagoRecord] = React.useState(
    convenioPagoModelProp
  );
  React.useEffect(() => {
    const queryData = async () => {
      const record = idProp
        ? (
            await client.graphql({
              query: getConvenioPago.replaceAll("__typename", ""),
              variables: { id: idProp },
            })
          )?.data?.getConvenioPago
        : convenioPagoModelProp;
      setConvenioPagoRecord(record);
    };
    queryData();
  }, [idProp, convenioPagoModelProp]);
  React.useEffect(resetStateValues, [convenioPagoRecord]);
  const validations = {
    descripcion: [{ type: "Required" }],
    fecha_inicio: [{ type: "Required" }],
    fecha_fin: [{ type: "Required" }],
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
          descripcion,
          fecha_inicio,
          fecha_fin,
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
            query: updateConvenioPago.replaceAll("__typename", ""),
            variables: {
              input: {
                id: convenioPagoRecord.id,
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
      {...getOverrideProps(overrides, "ConvenioPagoUpdateForm")}
      {...rest}
    >
      <TextField
        label="Descripcion"
        isRequired={true}
        isReadOnly={false}
        value={descripcion}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              descripcion: value,
              fecha_inicio,
              fecha_fin,
            };
            const result = onChange(modelFields);
            value = result?.descripcion ?? value;
          }
          if (errors.descripcion?.hasError) {
            runValidationTasks("descripcion", value);
          }
          setDescripcion(value);
        }}
        onBlur={() => runValidationTasks("descripcion", descripcion)}
        errorMessage={errors.descripcion?.errorMessage}
        hasError={errors.descripcion?.hasError}
        {...getOverrideProps(overrides, "descripcion")}
      ></TextField>
      <TextField
        label="Fecha inicio"
        isRequired={true}
        isReadOnly={false}
        type="date"
        value={fecha_inicio}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              descripcion,
              fecha_inicio: value,
              fecha_fin,
            };
            const result = onChange(modelFields);
            value = result?.fecha_inicio ?? value;
          }
          if (errors.fecha_inicio?.hasError) {
            runValidationTasks("fecha_inicio", value);
          }
          setFecha_inicio(value);
        }}
        onBlur={() => runValidationTasks("fecha_inicio", fecha_inicio)}
        errorMessage={errors.fecha_inicio?.errorMessage}
        hasError={errors.fecha_inicio?.hasError}
        {...getOverrideProps(overrides, "fecha_inicio")}
      ></TextField>
      <TextField
        label="Fecha fin"
        isRequired={true}
        isReadOnly={false}
        type="date"
        value={fecha_fin}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              descripcion,
              fecha_inicio,
              fecha_fin: value,
            };
            const result = onChange(modelFields);
            value = result?.fecha_fin ?? value;
          }
          if (errors.fecha_fin?.hasError) {
            runValidationTasks("fecha_fin", value);
          }
          setFecha_fin(value);
        }}
        onBlur={() => runValidationTasks("fecha_fin", fecha_fin)}
        errorMessage={errors.fecha_fin?.errorMessage}
        hasError={errors.fecha_fin?.hasError}
        {...getOverrideProps(overrides, "fecha_fin")}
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
          isDisabled={!(idProp || convenioPagoModelProp)}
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
              !(idProp || convenioPagoModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
