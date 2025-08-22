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
export declare type ConceptoPagoCreateFormInputValues = {
    nombre_concepto?: string;
    monto_base?: number;
};
export declare type ConceptoPagoCreateFormValidationValues = {
    nombre_concepto?: ValidationFunction<string>;
    monto_base?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type ConceptoPagoCreateFormOverridesProps = {
    ConceptoPagoCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    nombre_concepto?: PrimitiveOverrideProps<TextFieldProps>;
    monto_base?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type ConceptoPagoCreateFormProps = React.PropsWithChildren<{
    overrides?: ConceptoPagoCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: ConceptoPagoCreateFormInputValues) => ConceptoPagoCreateFormInputValues;
    onSuccess?: (fields: ConceptoPagoCreateFormInputValues) => void;
    onError?: (fields: ConceptoPagoCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: ConceptoPagoCreateFormInputValues) => ConceptoPagoCreateFormInputValues;
    onValidate?: ConceptoPagoCreateFormValidationValues;
} & React.CSSProperties>;
export default function ConceptoPagoCreateForm(props: ConceptoPagoCreateFormProps): React.ReactElement;
