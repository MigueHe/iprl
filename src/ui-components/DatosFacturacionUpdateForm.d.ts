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
export declare type DatosFacturacionUpdateFormInputValues = {
    rfc?: string;
    razon_social?: string;
    direccion?: string;
    correo_facturacion?: string;
};
export declare type DatosFacturacionUpdateFormValidationValues = {
    rfc?: ValidationFunction<string>;
    razon_social?: ValidationFunction<string>;
    direccion?: ValidationFunction<string>;
    correo_facturacion?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type DatosFacturacionUpdateFormOverridesProps = {
    DatosFacturacionUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    rfc?: PrimitiveOverrideProps<TextFieldProps>;
    razon_social?: PrimitiveOverrideProps<TextFieldProps>;
    direccion?: PrimitiveOverrideProps<TextFieldProps>;
    correo_facturacion?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type DatosFacturacionUpdateFormProps = React.PropsWithChildren<{
    overrides?: DatosFacturacionUpdateFormOverridesProps | undefined | null;
} & {
    id?: string;
    datosFacturacion?: any;
    onSubmit?: (fields: DatosFacturacionUpdateFormInputValues) => DatosFacturacionUpdateFormInputValues;
    onSuccess?: (fields: DatosFacturacionUpdateFormInputValues) => void;
    onError?: (fields: DatosFacturacionUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: DatosFacturacionUpdateFormInputValues) => DatosFacturacionUpdateFormInputValues;
    onValidate?: DatosFacturacionUpdateFormValidationValues;
} & React.CSSProperties>;
export default function DatosFacturacionUpdateForm(props: DatosFacturacionUpdateFormProps): React.ReactElement;
