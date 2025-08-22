/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
export declare type EscapeHatchProps = {
    [elementHierarchy: string]: Record<string, unknown>;
} | null;
export declare type VariantValues = {
    [key: string]: string;
};
export declare type Variant = {
    variantValues: VariantValues;
    overrides: EscapeHatchProps;
};
export declare type ValidationResponse = {
    hasError: boolean;
    errorMessage?: string;
};
export declare type ValidationFunction<T> = (value: T, validationResponse: ValidationResponse) => ValidationResponse | Promise<ValidationResponse>;
export declare type AlumnoUpdateFormInputValues = {
    matricula?: string;
    nombre?: string;
    beca_porcentaje?: number;
};
export declare type AlumnoUpdateFormValidationValues = {
    matricula?: ValidationFunction<string>;
    nombre?: ValidationFunction<string>;
    beca_porcentaje?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type AlumnoUpdateFormOverridesProps = {
    AlumnoUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    matricula?: PrimitiveOverrideProps<TextFieldProps>;
    nombre?: PrimitiveOverrideProps<TextFieldProps>;
    beca_porcentaje?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type AlumnoUpdateFormProps = React.PropsWithChildren<{
    overrides?: AlumnoUpdateFormOverridesProps | undefined | null;
} & {
    id?: string;
    alumno?: any;
    onSubmit?: (fields: AlumnoUpdateFormInputValues) => AlumnoUpdateFormInputValues;
    onSuccess?: (fields: AlumnoUpdateFormInputValues) => void;
    onError?: (fields: AlumnoUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: AlumnoUpdateFormInputValues) => AlumnoUpdateFormInputValues;
    onValidate?: AlumnoUpdateFormValidationValues;
} & React.CSSProperties>;
export default function AlumnoUpdateForm(props: AlumnoUpdateFormProps): React.ReactElement;
