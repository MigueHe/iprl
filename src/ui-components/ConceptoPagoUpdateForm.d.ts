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
export declare type ConceptoPagoUpdateFormInputValues = {
    nombre_concepto?: string;
    monto_base?: number;
};
export declare type ConceptoPagoUpdateFormValidationValues = {
    nombre_concepto?: ValidationFunction<string>;
    monto_base?: ValidationFunction<number>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type ConceptoPagoUpdateFormOverridesProps = {
    ConceptoPagoUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    nombre_concepto?: PrimitiveOverrideProps<TextFieldProps>;
    monto_base?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type ConceptoPagoUpdateFormProps = React.PropsWithChildren<{
    overrides?: ConceptoPagoUpdateFormOverridesProps | undefined | null;
} & {
    id?: string;
    conceptoPago?: any;
    onSubmit?: (fields: ConceptoPagoUpdateFormInputValues) => ConceptoPagoUpdateFormInputValues;
    onSuccess?: (fields: ConceptoPagoUpdateFormInputValues) => void;
    onError?: (fields: ConceptoPagoUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: ConceptoPagoUpdateFormInputValues) => ConceptoPagoUpdateFormInputValues;
    onValidate?: ConceptoPagoUpdateFormValidationValues;
} & React.CSSProperties>;
export default function ConceptoPagoUpdateForm(props: ConceptoPagoUpdateFormProps): React.ReactElement;
