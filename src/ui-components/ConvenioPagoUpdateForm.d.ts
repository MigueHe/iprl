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
export declare type ConvenioPagoUpdateFormInputValues = {
    descripcion?: string;
    fecha_inicio?: string;
    fecha_fin?: string;
};
export declare type ConvenioPagoUpdateFormValidationValues = {
    descripcion?: ValidationFunction<string>;
    fecha_inicio?: ValidationFunction<string>;
    fecha_fin?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type ConvenioPagoUpdateFormOverridesProps = {
    ConvenioPagoUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    descripcion?: PrimitiveOverrideProps<TextFieldProps>;
    fecha_inicio?: PrimitiveOverrideProps<TextFieldProps>;
    fecha_fin?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type ConvenioPagoUpdateFormProps = React.PropsWithChildren<{
    overrides?: ConvenioPagoUpdateFormOverridesProps | undefined | null;
} & {
    id?: string;
    convenioPago?: any;
    onSubmit?: (fields: ConvenioPagoUpdateFormInputValues) => ConvenioPagoUpdateFormInputValues;
    onSuccess?: (fields: ConvenioPagoUpdateFormInputValues) => void;
    onError?: (fields: ConvenioPagoUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: ConvenioPagoUpdateFormInputValues) => ConvenioPagoUpdateFormInputValues;
    onValidate?: ConvenioPagoUpdateFormValidationValues;
} & React.CSSProperties>;
export default function ConvenioPagoUpdateForm(props: ConvenioPagoUpdateFormProps): React.ReactElement;
