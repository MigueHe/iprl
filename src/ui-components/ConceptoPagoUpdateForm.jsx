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
import { getConceptoPago } from "../graphql/queries";
import { updateConceptoPago } from "../graphql/mutations";
const client = generateClient();
export default function ConceptoPagoUpdateForm(props) {
  const {
    id: idProp,
    conceptoPago: conceptoPagoModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    nombre_concepto: "",
    monto_base: "",
  };
  const [nombre_concepto, setNombre_concepto] = React.useState(
    initialValues.nombre_concepto
  );
  const [monto_base, setMonto_base] = React.useState(initialValues.monto_base);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = conceptoPagoRecord
      ? { ...initialValues, ...conceptoPagoRecord }
      : initialValues;
    setNombre_concepto(cleanValues.nombre_concepto);
    setMonto_base(cleanValues.monto_base);
    setErrors({});
  };
  const [conceptoPagoRecord, setConceptoPagoRecord] = React.useState(
    conceptoPagoModelProp
  );
  React.useEffect(() => {
    const queryData = async () => {
      const record = idProp
        ? (
            await client.graphql({
              query: getConceptoPago.replaceAll("__typename", ""),
              variables: { id: idProp },
            })
          )?.data?.getConceptoPago
        : conceptoPagoModelProp;
      setConceptoPagoRecord(record);
    };
    queryData();
  }, [idProp, conceptoPagoModelProp]);
  React.useEffect(resetStateValues, [conceptoPagoRecord]);
  const validations = {
    nombre_concepto: [],
    monto_base: [{ type: "Required" }],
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
          nombre_concepto: nombre_concepto ?? null,
          monto_base,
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
            query: updateConceptoPago.replaceAll("__typename", ""),
            variables: {
              input: {
                id: conceptoPagoRecord.id,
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
      {...getOverrideProps(overrides, "ConceptoPagoUpdateForm")}
      {...rest}
    >
      <TextField
        label="Nombre concepto"
        isRequired={false}
        isReadOnly={false}
        value={nombre_concepto}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              nombre_concepto: value,
              monto_base,
            };
            const result = onChange(modelFields);
            value = result?.nombre_concepto ?? value;
          }
          if (errors.nombre_concepto?.hasError) {
            runValidationTasks("nombre_concepto", value);
          }
          setNombre_concepto(value);
        }}
        onBlur={() => runValidationTasks("nombre_concepto", nombre_concepto)}
        errorMessage={errors.nombre_concepto?.errorMessage}
        hasError={errors.nombre_concepto?.hasError}
        {...getOverrideProps(overrides, "nombre_concepto")}
      ></TextField>
      <TextField
        label="Monto base"
        isRequired={true}
        isReadOnly={false}
        type="number"
        step="any"
        value={monto_base}
        onChange={(e) => {
          let value = isNaN(parseFloat(e.target.value))
            ? e.target.value
            : parseFloat(e.target.value);
          if (onChange) {
            const modelFields = {
              nombre_concepto,
              monto_base: value,
            };
            const result = onChange(modelFields);
            value = result?.monto_base ?? value;
          }
          if (errors.monto_base?.hasError) {
            runValidationTasks("monto_base", value);
          }
          setMonto_base(value);
        }}
        onBlur={() => runValidationTasks("monto_base", monto_base)}
        errorMessage={errors.monto_base?.errorMessage}
        hasError={errors.monto_base?.hasError}
        {...getOverrideProps(overrides, "monto_base")}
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
          isDisabled={!(idProp || conceptoPagoModelProp)}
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
              !(idProp || conceptoPagoModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
