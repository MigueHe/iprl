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
import { getCicloEscolar } from "../graphql/queries";
import { updateCicloEscolar } from "../graphql/mutations";
const client = generateClient();
export default function CicloEscolarUpdateForm(props) {
  const {
    id: idProp,
    cicloEscolar: cicloEscolarModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    anio_inicio: "",
    anio_fin: "",
  };
  const [anio_inicio, setAnio_inicio] = React.useState(
    initialValues.anio_inicio
  );
  const [anio_fin, setAnio_fin] = React.useState(initialValues.anio_fin);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = cicloEscolarRecord
      ? { ...initialValues, ...cicloEscolarRecord }
      : initialValues;
    setAnio_inicio(cleanValues.anio_inicio);
    setAnio_fin(cleanValues.anio_fin);
    setErrors({});
  };
  const [cicloEscolarRecord, setCicloEscolarRecord] = React.useState(
    cicloEscolarModelProp
  );
  React.useEffect(() => {
    const queryData = async () => {
      const record = idProp
        ? (
            await client.graphql({
              query: getCicloEscolar.replaceAll("__typename", ""),
              variables: { id: idProp },
            })
          )?.data?.getCicloEscolar
        : cicloEscolarModelProp;
      setCicloEscolarRecord(record);
    };
    queryData();
  }, [idProp, cicloEscolarModelProp]);
  React.useEffect(resetStateValues, [cicloEscolarRecord]);
  const validations = {
    anio_inicio: [{ type: "Required" }],
    anio_fin: [{ type: "Required" }],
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
          anio_inicio,
          anio_fin,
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
            query: updateCicloEscolar.replaceAll("__typename", ""),
            variables: {
              input: {
                id: cicloEscolarRecord.id,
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
      {...getOverrideProps(overrides, "CicloEscolarUpdateForm")}
      {...rest}
    >
      <TextField
        label="Anio inicio"
        isRequired={true}
        isReadOnly={false}
        type="date"
        value={anio_inicio}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              anio_inicio: value,
              anio_fin,
            };
            const result = onChange(modelFields);
            value = result?.anio_inicio ?? value;
          }
          if (errors.anio_inicio?.hasError) {
            runValidationTasks("anio_inicio", value);
          }
          setAnio_inicio(value);
        }}
        onBlur={() => runValidationTasks("anio_inicio", anio_inicio)}
        errorMessage={errors.anio_inicio?.errorMessage}
        hasError={errors.anio_inicio?.hasError}
        {...getOverrideProps(overrides, "anio_inicio")}
      ></TextField>
      <TextField
        label="Anio fin"
        isRequired={true}
        isReadOnly={false}
        type="date"
        value={anio_fin}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              anio_inicio,
              anio_fin: value,
            };
            const result = onChange(modelFields);
            value = result?.anio_fin ?? value;
          }
          if (errors.anio_fin?.hasError) {
            runValidationTasks("anio_fin", value);
          }
          setAnio_fin(value);
        }}
        onBlur={() => runValidationTasks("anio_fin", anio_fin)}
        errorMessage={errors.anio_fin?.errorMessage}
        hasError={errors.anio_fin?.hasError}
        {...getOverrideProps(overrides, "anio_fin")}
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
          isDisabled={!(idProp || cicloEscolarModelProp)}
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
              !(idProp || cicloEscolarModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
