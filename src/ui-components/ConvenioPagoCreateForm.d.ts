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
export declare type ConvenioPagoCreateFormInputValues = {
    descripcion?: string;
    fecha_inicio?: string;
    fecha_fin?: string;
};
export declare type ConvenioPagoCreateFormValidationValues = {
    descripcion?: ValidationFunction<string>;
    fecha_inicio?: ValidationFunction<string>;
    fecha_fin?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type ConvenioPagoCreateFormOverridesProps = {
    ConvenioPagoCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    descripcion?: PrimitiveOverrideProps<TextFieldProps>;
    fecha_inicio?: PrimitiveOverrideProps<TextFieldProps>;
    fecha_fin?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type ConvenioPagoCreateFormProps = React.PropsWithChildren<{
    overrides?: ConvenioPagoCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: ConvenioPagoCreateFormInputValues) => ConvenioPagoCreateFormInputValues;
    onSuccess?: (fields: ConvenioPagoCreateFormInputValues) => void;
    onError?: (fields: ConvenioPagoCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: ConvenioPagoCreateFormInputValues) => ConvenioPagoCreateFormInputValues;
    onValidate?: ConvenioPagoCreateFormValidationValues;
} & React.CSSProperties>;
export default function ConvenioPagoCreateForm(props: ConvenioPagoCreateFormProps): React.ReactElement;
