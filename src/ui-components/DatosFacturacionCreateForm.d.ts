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
export declare type DatosFacturacionCreateFormInputValues = {
    rfc?: string;
    razon_social?: string;
    direccion?: string;
    correo_facturacion?: string;
};
export declare type DatosFacturacionCreateFormValidationValues = {
    rfc?: ValidationFunction<string>;
    razon_social?: ValidationFunction<string>;
    direccion?: ValidationFunction<string>;
    correo_facturacion?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type DatosFacturacionCreateFormOverridesProps = {
    DatosFacturacionCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    rfc?: PrimitiveOverrideProps<TextFieldProps>;
    razon_social?: PrimitiveOverrideProps<TextFieldProps>;
    direccion?: PrimitiveOverrideProps<TextFieldProps>;
    correo_facturacion?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type DatosFacturacionCreateFormProps = React.PropsWithChildren<{
    overrides?: DatosFacturacionCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: DatosFacturacionCreateFormInputValues) => DatosFacturacionCreateFormInputValues;
    onSuccess?: (fields: DatosFacturacionCreateFormInputValues) => void;
    onError?: (fields: DatosFacturacionCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: DatosFacturacionCreateFormInputValues) => DatosFacturacionCreateFormInputValues;
    onValidate?: DatosFacturacionCreateFormValidationValues;
} & React.CSSProperties>;
export default function DatosFacturacionCreateForm(props: DatosFacturacionCreateFormProps): React.ReactElement;
