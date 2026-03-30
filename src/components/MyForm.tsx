import Form from "@rjsf/core";
import type { RJSFSchema } from "@rjsf/utils/lib/types.js";
import validator from "@rjsf/validator-ajv8";
import "./MyForm.css";

import { useState } from "react";

interface UserFormData {
    pais?: string;
    moneda?: string;
    idioma?: string;
}

const MyForm = () => {
    const [formData, setFormData] = useState<UserFormData>({});

    const schema: RJSFSchema = {
        type: "object",
        properties: {
            pais: {
                type: "string",
                title: "País",
                enum: ["Argentina", "España", "USA"]
            },
            moneda: { type: "string", title: "Moneda", enum: ["ARS", "EUR", "USD"] },
            idioma: { type: "string", title: "Idioma", enum: ["Español (Latam)", "Español (Castellano)"] }
        },
        dependencies: {
            pais: {
                oneOf: [
                    {
                        properties: {
                            pais: { enum: ["Argentina"] },
                            moneda: { enum: ["ARS", "CHACHOS", "Ticket Canasta"], default: "CHACHOS" },                                     //--> Supongamos que moneda == "ARS" (ya sea porque el usuario selecciono a mano o porque en la linea 25 moneda tiene como default: "ARS")
                                                                                                                                            // RJSF ignora este default cuando:
                                                                                                                                            // • el valor de moneda SI este presente entre las opciones del enum
                                                                                                                                            
                                                                                                                                            // RJSF aplica el dafault cuando:
                                                                                                                                            // • moneda == undefined
                                                                                                                                            // • El valor de moneda NO esta presente entre las opciones del enum

                                                                                                                                            // EJEMPLOS:
                                                                                                                                            // Supongamos que moneda es ARS (ya sea porque el usuario lo selecciono a mano o porque se seteo solo por un default en la linea 25) y ahora el usuario selecciona como pais a ESPAÑA
                                                                                                                                            // Ahora en el dropdown de moneda el default es EUR pero como moneda es ARS y ARS si esta presente en ["ARS", "EUR", "USD"] entonces el default "EUR" es ignorado

                                                                                                                                            
                            idioma: { enum: ["Porteño","Santafecino","Cordobes"], default: "Porteño"}
                        }
                    },
                    {
                        properties: {
                            pais: { enum: ["España"] },
                            moneda: { enum: ["ARS", "EUR", "USD"], default: "EUR" },                                                        // Contra ejemplo:
                                                                                                                                            // si el usuario hubiese seleccionado como moneda una que no este en este enum, como por ejemplo CHACHOS, entonces ahi si, al seleccionar como pais a españa si se hubiese aplicado el default de EUR porque CHACHOS no esta entre las opciones del enum de monedas para españa.
                            idioma: { enum: ["Español (Latam)", "Español (Castellano)", "Inglés"], default: "Español (Castellano)" }
                        }
                    },
                    {
                        properties: {
                            pais: { enum: ["USA"] },
                    moneda: { enum: ["ARS", "EUR", "USD"], default: "USD" },                                                                // Este default se va a aplicar o no dependiende de si el valor de moneda esta presente en este enum.
                                                                                                                                            // Ejemplo: el usuario selecciono pais españa, entonces moneda se seteo en EUR por el default de la linea 53, luego cambia el pais a USA, ahora moneda es EUR pero como EUR esta presente en el enum de monedas para USA entonces el default "USD" es ignorado y moneda sigue siendo EUR
                                                                                                                                            // Si luego el usuario selecciona pais Argentina, haciendo que moneda cambie a CHACHOS y luego cambiar el pais a USA, ahora moneda es CHACHOS pero como CHACHOS no esta presente en el enum de monedas para USA entonces se aplica el default "USD" y moneda cambia a USD
                            idioma: { enum: ["Español (Latam)", "Español (Castellano)", "Inglés"], default: "Inglés" }
                        }
                    },
                ]
            }
        }
    };
    const uiSchema: any = {
        "ui:order": ["pais", "moneda", "idioma"],  // Orden personalizado de los campos
    };


    const myWidgets = {
        // Aquí podrías definir widgets personalizados si lo deseas
    };

    const customValidate = (formData: any, errors: any) => {
        if (formData.moneda && formData.moneda === "ARS" && formData.pais !== "Argentina") {
            // errors.moneda.addError("La moneda ARS solo es válida para Argentina.");
        }
        return errors;
    }

    const onSubmit = ({ formData }: any) => {
        console.log("Datos del formulario:", formData);
    }

    const handleOnChange = ({ formData: nextFormData }: any) => {
        return;
        // const paisAnterior = formData.pais;
        // const paisNuevo = nextFormData.pais;

        // if (paisNuevo !== paisAnterior) {
        //     setFormData({
        //         ...nextFormData,
        //         moneda: undefined,
        //         idioma: undefined
        //     });
        // } else {
        //     setFormData(nextFormData);
        // }
    };

    return (
        <div >
            <div>My form:</div>
            <Form
                schema={schema}
                validator={validator}
                uiSchema={uiSchema}
                customValidate={customValidate} // <-- validacion personalizada
                onSubmit={onSubmit}
                onChange={handleOnChange}
                widgets={myWidgets}
                liveValidate={true} // <-- Con esto, valida mientras el usuario escribe
                showErrorList={false} // <-- Oculta la lista de errores al final del formulario
                formData={formData}

            >
                <div className="submit-wrapper">
                    <button type="submit" className="my-custom-button">
                        Guardar Perfil
                    </button>
                </div>
            </Form>
            <div>Fin</div>
        </div>
    );
};

export default MyForm;