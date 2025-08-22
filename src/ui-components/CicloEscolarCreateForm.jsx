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
import { createCicloEscolar } from "../graphql/mutations";
const client = generateClient();
export default function CicloEscolarCreateForm(props) {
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
    anio_inicio: "",
    anio_fin: "",
  };
  const [anio_inicio, setAnio_inicio] = React.useState(
    initialValues.anio_inicio
  );
  const [anio_fin, setAnio_fin] = React.useState(initialValues.anio_fin);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    setAnio_inicio(initialValues.anio_inicio);
    setAnio_fin(initialValues.anio_fin);
    setErrors({});
  };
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
            query: createCicloEscolar.replaceAll("__typename", ""),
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
      {...getOverrideProps(overrides, "CicloEscolarCreateForm")}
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
