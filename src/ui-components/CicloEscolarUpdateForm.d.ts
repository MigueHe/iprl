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
export declare type CicloEscolarUpdateFormInputValues = {
    anio_inicio?: string;
    anio_fin?: string;
};
export declare type CicloEscolarUpdateFormValidationValues = {
    anio_inicio?: ValidationFunction<string>;
    anio_fin?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type CicloEscolarUpdateFormOverridesProps = {
    CicloEscolarUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    anio_inicio?: PrimitiveOverrideProps<TextFieldProps>;
    anio_fin?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type CicloEscolarUpdateFormProps = React.PropsWithChildren<{
    overrides?: CicloEscolarUpdateFormOverridesProps | undefined | null;
} & {
    id?: string;
    cicloEscolar?: any;
    onSubmit?: (fields: CicloEscolarUpdateFormInputValues) => CicloEscolarUpdateFormInputValues;
    onSuccess?: (fields: CicloEscolarUpdateFormInputValues) => void;
    onError?: (fields: CicloEscolarUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: CicloEscolarUpdateFormInputValues) => CicloEscolarUpdateFormInputValues;
    onValidate?: CicloEscolarUpdateFormValidationValues;
} & React.CSSProperties>;
export default function CicloEscolarUpdateForm(props: CicloEscolarUpdateFormProps): React.ReactElement;
